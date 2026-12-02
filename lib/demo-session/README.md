# Demo session (development only)

This folder holds an **in-memory** mock sign-in used to access the dashboard shell while pages are migrated.

- No JWT, no API, no cookies.
- Session is stored in **`sessionStorage`** (tab only) so refresh and direct dashboard URLs work after login; closing the tab signs you out.
- Replace with real authentication when the Node.js backend is ready.

Use `signInDemo()` from `/login` (development entry button) or import `useDemoSession()` in client components.