package cli

import (
	"fmt"
	"os"
	"path/filepath"
	"slices"
	"strings"
	"testing"
	"time"

	coreidentity "github.com/BeMuCa/jaira/core/identity"
	"github.com/BeMuCa/jaira/core/ticket"
)

// logbook is the path of the logbook endpoints beside b.base.
func (b *writeBoard) logbook(code int, method, body string) map[string]any {
	b.t.Helper()
	all := b.base
	b.base = strings.TrimSuffix(all, "/tickets") + "/logbook"
	defer func() { b.base = all }()
	return b.want(code, method, "", body)
}

// listed is the logbook endpoint's tickets, "title place day by kind why".
func (b *writeBoard) listed() []string {
	b.t.Helper()
	got := []string{}
	for _, e := range b.logbook(200, "GET", "")["tickets"].([]any) {
		m := e.(map[string]any)
		got = append(got, fmt.Sprintf("%v|%v|%v|%v|%v|%v", m["title"], m["place"], m["day"], m["by"], m["kind"], m["why"]))
		if m["handle"] != ticket.Handle(m["id"].(string)) {
			b.t.Errorf("handle = %v of %v", m["handle"], m["id"])
		}
	}
	return got
}

func TestWebListsTheLogbook(t *testing.T) {
	b := newWriteBoard(t)
	if got := b.listed(); len(got) != 0 {
		t.Fatalf("empty logbook = %v", got)
	}
	s := webSrc(t, b.dir).s
	file := func(title, dir, extra string) string {
		id := b.create(title)
		fileAway(t, s, id, dir, extra)
		return id
	}
	rejected := func(kind, at string) string {
		return "rejected-kind: " + kind + "\nrejected-why: because " + kind + "\nrejected-by: grace\nrejected-at: " + at + "\n"
	}
	file("Old", filepath.Join(ticket.LogbookSubdir, "al-20261001"), "")
	file("Undated", filepath.Join(ticket.LogbookSubdir, "misc"), "")
	file("Dup", ticket.ArchiveSubdir, rejected("duplicate", "2026-10-02T12:00:00Z"))
	file("Obsolete", ticket.ArchiveSubdir, rejected("obsolete", "2026-10-03T12:00:00Z"))
	file("Wontfix", ticket.ArchiveSubdir, rejected("wontfix", "2026-10-04T12:00:00Z"))
	archived := b.create("Archived")
	b.want(200, "POST", "/"+archived+"/archive", `{}`)

	// On the board and filed at once: the board wins.
	both := b.create("Both")
	copyFiled(t, s, both, filepath.Join(ticket.LogbookSubdir, "al-20261001"))

	// A milestone file and a file that does not parse are not tickets.
	for _, p := range []string{
		filepath.Join(s.LogbookDir(), "al-20261001", ticket.MilestonesSubdir, "round-01ARZ3NDEKTSV4RRFFQ69G5FAV.md"),
		filepath.Join(s.LogbookDir(), "al-20261001", "01ARZ3NDEKTSV4RRFFQ69G5FAV-broken.md"),
	} {
		if err := os.MkdirAll(filepath.Dir(p), 0o755); err != nil {
			t.Fatal(err)
		}
		if err := os.WriteFile(p, []byte("not frontmatter at all"), 0o644); err != nil {
			t.Fatal(err)
		}
	}

	today := time.Now().Format("2006-01-02")
	want := []string{
		"Archived|archive|" + today + "|ada||",
		"Wontfix|archive|2026-10-04|grace|wontfix|because wontfix",
		"Obsolete|archive|2026-10-03|grace|obsolete|because obsolete",
		"Dup|archive|2026-10-02|grace|duplicate|because duplicate",
		"Old|logbook|2026-10-01|ada||",
		"Undated|logbook||ada||",
	}
	got := b.listed()
	if !slices.Equal(got, want) {
		t.Errorf("list =\n%s\nwant\n%s", strings.Join(got, "\n"), strings.Join(want, "\n"))
	}
}

// copyFiled puts a copy of a board ticket's file into dir under .jaira.
func copyFiled(t *testing.T, s *ticket.Store, id, dir string) {
	t.Helper()
	tk, err := s.Load(id)
	if err != nil {
		t.Fatal(err)
	}
	raw, err := os.ReadFile(tk.Path)
	if err != nil {
		t.Fatal(err)
	}
	to := filepath.Join(s.Root, ticket.DirName, dir, filepath.Base(tk.Path))
	if err := os.MkdirAll(filepath.Dir(to), 0o755); err != nil {
		t.Fatal(err)
	}
	if err := os.WriteFile(to, raw, 0o644); err != nil {
		t.Fatal(err)
	}
}

func TestWebListsATicketRejectedOnItsRef(t *testing.T) {
	ada, _ := twoBoards(t)
	t.Setenv("JAIRA_USER", "ada")
	id := createTicket(t, ada, "On the ref")
	if out, err := runAndSend(t, ada, "reject", id, "--why", "never", "--force"); err != nil {
		t.Fatalf("reject: %v\n%s", err, out)
	}
	b := hubOver(t, ada)
	want := []string{"On the ref|ref|" + time.Now().UTC().Local().Format("2006-01-02") + "|ada|wontfix|never"}
	if got := b.listed(); !slices.Equal(got, want) {
		t.Errorf("list = %v; want %v", got, want)
	}
	b.want(404, "POST", "/"+id+"/restore", `{}`)
}

func idList(ids ...string) string { return quote2(ids) }

// titles is the answer's filed tickets by title.
func titles(ans map[string]any) []string {
	out := []string{}
	for _, f := range ans["filed"].([]any) {
		out = append(out, f.(map[string]any)["title"].(string))
	}
	slices.Sort(out)
	return out
}

func keptText(ans map[string]any) string {
	var out []string
	for _, k := range ans["kept"].([]any) {
		out = append(out, k.(string))
	}
	return strings.Join(out, "\n")
}

// File away files what its question counted and nothing else.
func TestWebFilesTheCountedTicketsOfTheLastLane(t *testing.T) {
	b := newWriteBoard(t)
	src := webSrc(t, b.dir)
	lanes := filepath.Join(b.dir, ticket.DirName, "lanes")
	two := filepath.Join(b.dir, ticket.DirName, "boards", "two", "lanes")
	if err := os.CopyFS(two, os.DirFS(lanes)); err != nil {
		t.Fatal(err)
	}
	done := func(title string) string {
		id := b.create(title)
		editTicketFile(t, src, id, "done", "", "")
		return id
	}
	one, holds, left, arrived, clash := done("One"), done("Holds"), done("Left"), done("Arrived"), done("Clash")
	other := done("Other board")
	if out, err := runCLI(t, b.dir, "set", other, "board=two"); err != nil {
		t.Fatalf("set board: %v\n%s", err, out)
	}
	b.want(200, "POST", "/"+holds+"/dod", `{"section":"after-done","items":["close `+ticket.Handle(left)+` and `+ticket.Handle(other)+`"]}`)
	// Left the lane between the question and the answer.
	editTicketFile(t, src, left, "todo", "", "")
	// The folder holds the name already, so this one cannot be filed.
	copyFiled(t, src.s, clash, filepath.Join(ticket.LogbookSubdir, coreidentity.LogbookFolder("ada", time.Now())))

	b.logbook(400, "POST", `{"board":"","ids":[]}`)
	b.logbook(400, "POST", ``)
	b.logbook(400, "POST", `{"ids":["x"],"nope":1}`)
	b.logbook(404, "POST", `{"board":"nine","ids":["x"]}`)

	body := `{"board":"default","ids":` + idList(one, holds, left, clash, other, one) + `}`
	ans := b.logbook(200, "POST", body)
	if ans["lane"] != "done" || !slices.Equal(titles(ans), []string{"One"}) {
		t.Errorf("answer = %v", ans)
	}
	kept := keptText(ans)
	if strings.Contains(kept, ticket.Handle(arrived)) || strings.Contains(kept, ticket.Handle(one)) {
		t.Errorf("kept names a ticket not asked for, or a filed one:\n%s", kept)
	}
	for id, want := range map[string]string{holds: "after-done", left: "no longer in done", clash: "exists", other: "no longer in done"} {
		named := func(line string) bool {
			return strings.Contains(line, ticket.Handle(id)) && strings.Contains(line, want)
		}
		if !slices.ContainsFunc(strings.Split(kept, "\n"), named) {
			t.Errorf("kept does not say %q of %s:\n%s", want, ticket.Handle(id), kept)
		}
	}
	for id, status := range map[string]string{holds: "done", left: "todo", arrived: "done", clash: "done", other: "done"} {
		if got := b.load(id).Status; got != status {
			t.Errorf("%s = %q, want %q", id, got, status)
		}
	}

	again := b.logbook(200, "POST", body)
	if len(titles(again)) != 0 {
		t.Errorf("a second identical request filed %v", titles(again))
	}
	if !strings.Contains(keptText(again), ticket.Handle(one)+" is no longer in done") {
		t.Errorf("kept = %s", keptText(again))
	}

	// The other board's last lane is its own.
	ans = b.logbook(200, "POST", `{"board":"two","ids":`+idList(other, arrived)+`}`)
	if !slices.Equal(titles(ans), []string{"Other board"}) || b.load(arrived).Status != "done" {
		t.Errorf("board two = %v", ans)
	}
}

// On a board with a remote: a ticket on its ref is not filed, filing is queued
// and pushed, and Restore brings a filed one back.
func TestWebFilesAndRestoresOnASharedBoard(t *testing.T) {
	ada, _ := twoBoards(t)
	t.Setenv("JAIRA_USER", "ada")
	id, ref := createTicket(t, ada, "Here"), createTicket(t, ada, "On the ref")
	if out, err := runCLI(t, ada, "pull", id); err != nil {
		t.Fatalf("pull: %v\n%s", err, out)
	}
	editTicketFile(t, webSrc(t, ada), id, "done", "", "")
	b := hubOver(t, ada)
	ans := b.logbook(200, "POST", `{"board":"","ids":`+idList(id, ref)+`}`)
	if !slices.Equal(titles(ans), []string{"Here"}) || ans["push_error"] != nil {
		t.Fatalf("answer = %v", ans)
	}
	if !strings.Contains(fmt.Sprint(ans["queued"]), id) {
		t.Errorf("queued = %v", ans["queued"])
	}
	if got := b.listed(); len(got) != 1 || !strings.HasPrefix(got[0], "Here|logbook|") {
		t.Errorf("list = %v", got)
	}
	b.want(200, "POST", "/"+id+"/restore", `{}`)
	if got := b.load(id).Status; got != "done" {
		t.Errorf("restored into %q", got)
	}
}
