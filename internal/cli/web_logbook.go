package cli

import (
	"cmp"
	"errors"
	"fmt"
	"path/filepath"
	"slices"
	"strings"
	"time"

	"github.com/BeMuCa/jaira/core/edit"
	coreidentity "github.com/BeMuCa/jaira/core/identity"
	"github.com/BeMuCa/jaira/core/lane"
	"github.com/BeMuCa/jaira/core/link"
	"github.com/BeMuCa/jaira/core/people"
	"github.com/BeMuCa/jaira/core/ticket"
	"github.com/BeMuCa/jaira/core/web"
)

// Filed lists the tickets off the board: logged, archived and rejected. A
// ticket the board shows is not among them, and a file that does not parse is
// skipped, as the board and the search skip it.
func (w *webSource) Filed() ([]web.LogbookEntry, error) {
	w.mu.Lock()
	defer w.mu.Unlock()
	all, err := w.s.List()
	if _, err := partial(err); err != nil {
		return nil, err
	}
	who := coreidentity.People(w.root)
	listed := map[string]bool{}
	for _, t := range all {
		listed[t.ID] = true
	}
	var out []web.LogbookEntry
	for id, path := range w.s.FiledAwayIDs() {
		if listed[id] {
			continue
		}
		t, err := ticket.LoadHeader(path)
		if err != nil {
			continue
		}
		listed[id] = true
		out = append(out, logbookEntry(t, link.PlaceOf(path), who))
	}
	for _, t := range w.s.RejectedOffBoard() {
		if listed[t.ID] {
			continue
		}
		listed[t.ID] = true
		out = append(out, logbookEntry(t, link.PlaceRef, who))
	}
	slices.SortFunc(out, func(a, b web.LogbookEntry) int {
		return cmp.Or(strings.Compare(b.Day, a.Day), strings.Compare(b.ID, a.ID))
	})
	return out, nil
}

// logbookEntry is a ticket off the board as the page lists it. An archived ticket stores
// no archive date and no archiver, so its last change stands in; a logbook
// folder holds initials only, so the name is the last writer too.
func logbookEntry(t *ticket.Ticket, place link.Place, who *people.List) web.LogbookEntry {
	e := web.LogbookEntry{
		ID: t.ID, Handle: ticket.Handle(t.ID), Title: t.Title,
		Place: string(place), By: who.Canonical(t.UpdatedBy),
	}
	if r := t.Rejected; r.Kind != "" {
		e.Kind, e.Why, e.By, e.Day = r.Kind, r.Why, who.Canonical(r.By), dayOf(r.At)
	} else if place == link.PlaceLogbook {
		day, _ := ticket.LogbookFolderDay(filepath.Base(filepath.Dir(t.Path)), time.Local)
		e.Day = dayOf(day)
	} else {
		e.Day = dayOf(t.UpdatedAt)
	}
	return e
}

// dayOf is t's day here, "" for no time.
func dayOf(t time.Time) string {
	if t.IsZero() {
		return ""
	}
	return t.Local().Format("2006-01-02")
}

// FileAway is 'jaira logbook --all' for the tickets the page's question
// counted: those of ids that stand in the last lane of board.
func (w *webSource) FileAway(board string, ids []string) (*web.LaneFiled, error) {
	defer w.begin()()
	board, err := lane.NormalizeBoard(board)
	if err != nil {
		return nil, fmt.Errorf("%v: %w", err, web.ErrInvalid)
	}
	lanes, err := lane.LoadBoard(w.root, board)
	if errors.Is(err, lane.ErrNoSuchBoard) {
		return nil, fmt.Errorf("%v: %w", err, web.ErrNotFound)
	}
	if err != nil {
		return nil, err
	}
	res, err := edit.LogbookLane(w.s, lanes, coreidentity.LogbookFolder(w.s.Actor, time.Now()), func(t *ticket.Ticket) bool {
		return lane.BoardOf(t) == board && slices.Contains(ids, t.ID)
	})
	if err != nil {
		return nil, webErr(err)
	}
	ans := &web.LaneFiled{Lane: res.Lane, Filed: []web.FiledTicket{}, Kept: append([]string{}, res.Kept...)}
	if res.Left != nil {
		ans.Kept = append(ans.Kept, res.Left.Problems...)
	}
	filed := map[string]bool{}
	for _, f := range res.Filed {
		ans.Filed = append(ans.Filed, web.FiledTicket{ID: f.ID, Handle: ticket.Handle(f.ID), Title: f.Title})
		filed[f.ID] = true
	}
	// Every asked ticket is filed or named in kept. One still in the lane is
	// named there with its reason; the others have left it. Asked of the store,
	// not of the kept text: an after-done step can hold any ticket's handle.
	for i, id := range ids {
		if filed[id] || slices.Contains(ids[:i], id) {
			continue
		}
		t, err := w.s.Load(id)
		switch {
		case err != nil && !errors.Is(err, ticket.ErrNotFound):
			ans.Kept = append(ans.Kept, fmt.Sprintf("%s: %v", ticket.Handle(id), err))
		case err != nil || t.ID != id || t.ReadOnly || t.Status != res.Lane || lane.BoardOf(t) != board:
			ans.Kept = append(ans.Kept, fmt.Sprintf("%s is no longer in %s", ticket.Handle(id), res.Lane))
		}
	}
	return ans, w.saved(nil)
}
