package outbox

import "testing"

func TestAnEntryKnowsTheContentsItSuperseded(t *testing.T) {
	b := &Box{Dir: t.TempDir()}
	queue := func(op Op, content string) Entry {
		t.Helper()
		if err := b.Queue("id", op, []byte(content), "lease", "ada"); err != nil {
			t.Fatal(err)
		}
		e, _ := b.Pending("id")
		return e
	}
	queue(OpWrite, "one\n")
	queue(OpWrite, "two\n")
	e := queue(OpWrite, "two\n")
	for state, want := range map[string]bool{"one\r\n": true, "two\n": true, "three\n": false} {
		if got := e.Continues([]byte(state)); got != want {
			t.Errorf("Continues(%q) = %v", state, got)
		}
	}
	queue(OpDelete, "")
	if e := queue(OpWrite, "three\n"); e.Continues([]byte("one\n")) {
		t.Error("carried over a delete")
	}
	e = queue(OpWrite, "four\n")
	if err := b.Replace(e, []byte("merged\n"), "sha", "ada"); err != nil {
		t.Fatal(err)
	}
	if e, _ := b.Pending("id"); e.Continues([]byte("three\n")) {
		t.Error("kept over Replace")
	}
	seen := queue(OpWrite, "five\n")
	queue(OpWrite, "six\n")
	sha := "next"
	if err := b.settle(seen, &sha); err != nil {
		t.Fatal(err)
	}
	if e, _ := b.Pending("id"); e.Continues([]byte("five\n")) {
		t.Error("kept over settle")
	}
}
