package cli

import (
	"fmt"
	"strings"
	"testing"

	"github.com/BeMuCa/jaira/core/ticket"
)

// asks puts a new ticket in lane with an open question.
func (b *writeBoard) asks(lane string) string {
	b.t.Helper()
	id := b.create("Asks")
	b.setLane(id, lane)
	if out, err := runCLI(b.t, b.dir, "set", id, "question=blue or red?"); err != nil {
		b.t.Fatalf("set: %v\n%s", err, out)
	}
	return id
}

// closed wants id's question emptied and its text in exactly one note.
func (b *writeBoard) closed(id string) {
	b.t.Helper()
	tk := b.load(id)
	if tk.Question != "" {
		b.t.Errorf("question = %q, want empty", tk.Question)
	}
	if n := strings.Count(tk.Body, "Question was: blue or red?"); n != 1 {
		b.t.Errorf("%d notes hold the question, want 1:\n%s", n, tk.Body)
	}
}

func TestMoveCommandClosesTheQuestion(t *testing.T) {
	b := newWriteBoard(t)
	id := b.asks("human")
	if out, err := runCLI(t, b.dir, "move", id, "--to", "in-progress"); err != nil {
		t.Fatalf("move: %v\n%s", err, out)
	}
	if got := jsonCLI(t, b.dir, "show", id); fmt.Sprint(got["question"]) != "" && got["question"] != nil {
		t.Errorf("show --json reads question %v", got["question"])
	}
	b.closed(id)

	// A question a worker sets in a work lane stays over a move.
	if out, err := runCLI(t, b.dir, "set", id, "question=still open?"); err != nil {
		t.Fatalf("set: %v\n%s", err, out)
	}
	if out, err := runCLI(t, b.dir, "move", id, "--to", "todo"); err != nil {
		t.Fatalf("move: %v\n%s", err, out)
	}
	if got := b.load(id).Question; got != "still open?" {
		t.Errorf("question after a move between work lanes = %q", got)
	}
}

func TestWebMovesCloseTheQuestion(t *testing.T) {
	b := newWriteBoard(t)

	moved := b.asks("human")
	b.want(200, "POST", "/"+moved+"/move", `{"to":"in-progress","note":"go on"}`)
	b.closed(moved)

	one, two := b.asks("human"), b.asks("human")
	b.want(200, "POST", "/move", `{"ids":`+quote2([]string{one, two})+`,"to":"in-progress","note":"go on"}`)
	b.closed(one)
	b.closed(two)

	answered := b.asks("human")
	b.want(200, "POST", "/"+answered+"/move",
		`{"to":"in-progress","from":"human","note":"blue\n\nQuestion was: blue or red?","answers":"blue or red?"}`)
	b.closed(answered)
	if n := len(ticket.Notes(b.load(answered).Body)); n != 1 {
		t.Errorf("an answer wrote %d notes, want its own only", n)
	}

	givenBack := b.asks("human")
	b.want(200, "POST", "/"+givenBack+"/move", `{"to":"todo","from":"human","note":"not yet"}`)
	b.closed(givenBack)
}
