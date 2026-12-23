// The Create epic dialog, hosted by the app so that the header and n open it
// over any page. repo is the repository it was opened in, '' when closed.
export const epicForm = $state({ repo: '' });

// The epics created here, by name: the Epics view shows them although a filter
// would hide them, until the person changes the filter. Kept for the tab, so a
// reload of the page does not hide them.
const KEY = 'jaira.fresh-epics';

function read(): { repo: string; names: string[] } {
  try {
    const f = JSON.parse(sessionStorage.getItem(KEY) ?? '');
    if (typeof f?.repo === 'string' && Array.isArray(f.names)) return f;
  } catch {
    // nothing kept
  }
  return { repo: '', names: [] };
}

export const fresh = $state({ ...read(), scroll: '' });

function keep(repo: string, names: string[]) {
  fresh.repo = repo;
  fresh.names = names;
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ repo, names }));
  } catch {
    // private mode: the list lives as long as the page
  }
}

export function addFresh(repo: string, name: string) {
  keep(repo, [...(fresh.repo === repo ? fresh.names : []), name]);
  fresh.scroll = name;
}

export const forgetFresh = () => keep('', []);
