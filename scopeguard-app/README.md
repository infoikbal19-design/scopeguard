# ScopeGuard

A demo app for pricing extra client requests and getting them approved before the work starts. All data is sample data and stays in the visitor's browser. There is no backend and no login.

## Run it

You need Node 20.9 or later.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. `npm test` runs the tests for calculations, wording, validation and saved data.

## Where things are

| Folder | Holds |
| --- | --- |
| `lib/calculations.ts` | Every total and date calculation |
| `lib/text.ts` | Money, dates and the sentences built from them |
| `lib/validation.ts` | Field rules and error messages |
| `lib/store.ts` | Reading and saving in the browser, under `scopeguard:v1` |
| `lib/sample-data.ts` | The sample projects and requests |
| `components/ui/` | Small shared parts, on Radix (as in shadcn/ui) |
| `components/` | Screens and larger parts |
| `app/globals.css` | Design tokens |

## How to see the states that are hard to reach

"Console" means the browser's developer tools. Refreshing the page undoes every console command. "Reset demo" restores the sample data.

| State | Steps |
| --- | --- |
| Save failed: new request, approve, decline or withdraw | On that page, run `Storage.prototype.setItem = () => { throw new Error("test") }` in the console. Then press the button |
| "Sending…" | On New request, fill in the form. Run `const t = setTimeout; window.setTimeout = (f, ms) => t(f, (ms \|\| 0) + 3000)`. Then press "Send for approval". Without this, it shows for less than a blink, because saving in the browser is almost instant |
| Copy failed | On Ready to share, or in a pending request's details, run `navigator.clipboard.writeText = () => Promise.reject()`. Then press "Copy link" |
| Budget changed | Create a second request on Website redesign. Open `/approve/online-ordering` in one tab and type a name. Approve the second request in another tab. Press "Approve" in the first tab |
| Client answered first | Open the pending request's details and press "Withdraw". Approve the request in another tab. Then press "Withdraw request" in the first |
| Already answered | Approve a request, then refresh the page. For one that was declined, open `/approve/merchandise-mock-ups` |
| No charge, or no extra days | Create a request with a cost of 0, or with 0 extra days |
| Saved data unreadable | Run `localStorage.setItem("scopeguard:v1", "x")` on the Dashboard, then refresh |
| No projects yet | Run `localStorage.setItem("scopeguard:v1", '{"projects":[],"requests":[]}')`, then refresh the Dashboard |
| Loading | In the Network tab, choose a slow connection, then refresh the Dashboard |
| Not found | Open `/abc`, `/projects/abc` or `/approve/abc` |
