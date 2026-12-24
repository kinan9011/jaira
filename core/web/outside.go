package web

import (
	"bytes"
	"cmp"
	"encoding/json"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"slices"
	"strings"
)

// hidePaths keeps where things lie on this machine from a reader who comes
// through AllowHost: each of the Start repository's directories is written as
// its last element alone, and the home directory as ~. It works on the finished
// answer, so a route added later is covered as well.
func (h *Hub) hidePaths(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// The events name repositories by key, and a buffer would hold them back.
		if !fromOutside(h.AllowHost, r) || !strings.HasPrefix(r.URL.Path, "/api/") || r.URL.Path == "/api/events" {
			next.ServeHTTP(w, r)
			return
		}
		buf := &bodyBuffer{ResponseWriter: w, status: http.StatusOK}
		next.ServeHTTP(buf, r)
		body, hide := buf.body.Bytes(), h.pathHider()
		var parts map[string]json.RawMessage
		if r.URL.Path == "/api/waiting" && json.Unmarshal(body, &parts) == nil && parts["tickets"] != nil {
			// The phone signs the words of a ticket as they stand: they stay.
			for k, v := range parts {
				if k != "tickets" {
					parts[k] = hide(v)
				}
			}
			if b, err := json.Marshal(parts); err == nil {
				body = b
			}
		} else {
			body = hide(body)
		}
		w.WriteHeader(buf.status)
		_, _ = w.Write(body)
	})
}

// bodyBuffer holds an answer back until it is complete.
type bodyBuffer struct {
	http.ResponseWriter
	status int
	body   bytes.Buffer
}

func (b *bodyBuffer) WriteHeader(status int)      { b.status = status }
func (b *bodyBuffer) Write(p []byte) (int, error) { return b.body.Write(p) }

// pathHider is what hidePaths does to a piece of JSON.
func (h *Hub) pathHider() func([]byte) []byte {
	names := map[string]string{}
	add := func(dir, name string) {
		for _, d := range []string{dir, realPath(dir)} {
			if filepath.IsAbs(d) && filepath.Dir(d) != d {
				names[d] = name
			}
		}
	}
	if home, err := os.UserHomeDir(); err == nil {
		add(home, "~")
	}
	h.mu.RLock()
	e := h.repos[h.start]
	h.mu.RUnlock()
	if e != nil {
		add(e.root, filepath.Base(e.root))
		e.mu.Lock()
		hd := e.handle
		e.mu.Unlock()
		if hd != nil && hd.LocalDirs != nil {
			for _, d := range hd.LocalDirs() {
				add(d, filepath.Base(d))
			}
		}
	}
	dirs := make([]string, 0, len(names))
	for d := range names {
		dirs = append(dirs, d)
	}
	// The longest first: one may lie in another.
	slices.SortFunc(dirs, func(a, b string) int { return cmp.Or(len(b)-len(a), strings.Compare(a, b)) })
	return func(b []byte) []byte {
		for _, d := range dirs {
			// As it stands inside a JSON string, ending where the name ends.
			in, _ := json.Marshal(d)
			re := regexp.MustCompile(regexp.QuoteMeta(string(in[1:len(in)-1])) + `([^\pL\pN_-]|$)`)
			b = re.ReplaceAllFunc(b, func(m []byte) []byte {
				rest := m[len(in)-2:]
				name, _ := json.Marshal(names[d])
				return slices.Concat(name[1:len(name)-1], rest)
			})
		}
		return b
	}
}

func realPath(dir string) string {
	if real, err := filepath.EvalSymlinks(dir); err == nil {
		return real
	}
	return dir
}
