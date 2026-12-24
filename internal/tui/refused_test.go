package tui

import (
	"os/exec"
	"path/filepath"
	"strings"
	"testing"

	"github.com/BeMuCa/jaira/core/gitref"
	"github.com/BeMuCa/jaira/core/outbox"
	"github.com/BeMuCa/jaira/core/refsync"
	"github.com/BeMuCa/jaira/core/ticket"
)

// A teammate took the ticket off the board before this board's own send. It says so on the board itself, on
// every reload until somebody deals with it, and leaves the refusal on file.
func TestTheBoardShowsAWriteThatWasNotSent(t *testing.T) {
	if _, err := exec.LookPath("git"); err != nil {
		t.Skip("git is not on PATH")
	}
	root := t.TempDir()
	t.Setenv("JAIRA_HOME", filepath.Join(root, "home"))
	bare := filepath.Join(root, "board.git")
	run(t, root, "git", "init", "--bare", "--quiet", bare)
	clone := filepath.Join(root, "ada")
	run(t, root, "git", "clone", "--quiet", bare, clone)
	run(t, clone, "git", "config", "user.name", "ada")
	run(t, clone, "git", "config", "user.email", "ada@example.test")
	s, err := ticket.At(clone)
	if err != nil {
		t.Fatal(err)
	}
	if _, err := s.Init(); err != nil {
		t.Fatal(err)
	}
	s.Actor = "ada"
	y := refsync.New(s, "origin", "ada")
	s.Recorder, s.Source = y, y
	id := "01AAAAAAAAAAAAAAAAAAAAAAAB"
	if _, err := s.Create(map[string]string{
		ticket.FieldID: id, ticket.FieldTitle: "shared", ticket.FieldStatus: "backlog", ticket.FieldCreator: "ada",
	}, nil, "# shared\n"); err != nil {
		t.Fatal(err)
	}
	m, err := New(s)
	if err != nil {
		t.Fatal(err)
	}
	m.refSync, m.width, m.height = y, 100, 30
	m.Update(fetchRefs(y)())
	if m.refused != "" {
		t.Fatalf("nothing was refused yet: %q", m.refused)
	}

	if _, err := s.Mutate(id, func(tk *ticket.Ticket) error { return tk.Doc().SetScalar(ticket.FieldGoal, "ada's") }); err != nil {
		t.Fatal(err)
	}
	run(t, bare, "git", "update-ref", "-d", gitref.RefName(id))

	m.Update(fetchRefs(y)())
	for _, width := range []int{100, 60} {
		m.width = width
		if err := m.reload(); err != nil {
			t.Fatal(err)
		}
		if out := m.render(); !strings.Contains(out, "not sent, run 'jaira fetch' and repeat: AAAAAB") {
			t.Fatalf("the board does not say it:\n%s", out)
		}
	}
	lost := y.LostRaces()
	if len(lost) != 1 {
		t.Fatalf("%d on file, want 1: the board only shows it", len(lost))
	}
	y.Told(lost)
	if err := m.reload(); err != nil {
		t.Fatal(err)
	}
	if m.refused != "" {
		t.Errorf("dealt with and still shown: %q", m.refused)
	}
}

// A fetch in the background may have met the conflict; the board says so even
// where its own send reaches nothing, and until it is settled.
func TestTheBoardNamesAHeldTicketWithoutARemote(t *testing.T) {
	held := []refsync.Report{{Result: outbox.Result{ID: "01AAAAAAAAAAAAAAAAAAAAAAAB", Kind: outbox.KindTicket, Outcome: outbox.Held, Fields: []string{"goal"}}}}
	got := refusedLine(nil, held)
	if !strings.Contains(got, "AAAAAB (goal)") || !strings.Contains(got, "jaira resolve") || strings.Contains(got, "jaira fetch") {
		t.Errorf("the board says %q", got)
	}
}
