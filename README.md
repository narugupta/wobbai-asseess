# Wobb Scout — Influencer Search (Assignment Submission)

A reworked version of the Wobb starter influencer search app — React + TypeScript + Vite + Tailwind CSS, with Zustand for state management, a redesigned UI, and a fully working "Add to List" feature.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## What Changed

### 1. Bugs & issues fixed
- **Broken engagement-rate math on the profile detail page.** The stat grid multiplied the rate by `10000` (e.g. showing `320.00%`) while a second card on the same page used the correct `formatEngagementRate` helper (`× 100`). Both now go through one shared, correct formatter.
- **Case-sensitive, diacritic-sensitive search.** The original filter did `username.includes(query)` with no lowercasing on the username side, so `"Beast"` and `"beast"` returned different result sets. Search now normalizes both sides (case + accents) and matches across username, full name, handle, and platform label.
- **Non-functional "Add to List."** The button existed but was permanently `disabled` with a `// TODO` comment on both the card and the detail page. It's now a real feature (see below).
- **Dead / unused code removed:** `SearchBar.tsx` was never imported anywhere; `react-beautiful-dnd` was a dependency in `package.json` but wasn't used by a single component. Both are gone.
- **Duplicated formatting logic.** `formatFollowersLocal` was redefined separately inside `ProfileCard` and `ProfileDetailPage` (with different rounding behavior between the two). Consolidated into `src/utils/formatters.ts`.
- **Fixed-width, non-responsive cards.** Cards were hard-coded to `w-[700px]`, which broke on anything narrower than a desktop viewport. Replaced with a responsive layout.
- **Missing `alt` text and click targets that weren't real buttons/links**, which broke keyboard and screen-reader navigation (see Accessibility below).
- **Unused debug state.** `SearchPage` tracked a `clickCount` state purely to `console.log` on every profile click — removed.
- **Unsafe external links.** `target="_blank"` links had no `rel="noreferrer"`, a reverse-tabnabbing risk. Fixed on every outbound link.

### 2. UI/UX redesign
Full visual redesign on top of Tailwind CSS: a sticky header with a live "selected" count, a stats strip (total reach / avg engagement / active results), platform tabs, a search bar with an icon and proper `<label>`, responsive card grid, a sticky "Selected List" side panel, and a loading skeleton + empty/not-found states on the profile detail page. Built mobile-first (`sm:`/`lg:` breakpoints throughout) rather than assuming desktop width.

### 3. Zustand for state management
> Note: the starter project as provided didn't actually contain a React Context implementation to migrate away from — state was local `useState` in each page. In the spirit of the requirement, all shared/cross-page state (the selected-profiles list) now lives in a single Zustand store instead of being local component state or prop-drilled.

`src/store/selectedProfiles.ts`:
- `create<SelectedProfilesState>()(persist(...))` — Zustand with the `persist` middleware backed by `localStorage`.
- Components subscribe to narrow slices (e.g. `useSelectedProfilesStore(state => state.profiles.length)`) so unrelated state changes don't trigger extra re-renders.

### 4. "Select Profile & Add to List" — fully implemented
- **Add:** `AddToListButton` on both the search card and the profile detail page calls `addProfile(profile, platform)`.
- **Duplicate prevention:** each profile is keyed by `` `${platform}:${user_id ?? username}` `` (`getProfileKey`), so the same creator can't be added twice, and re-adding is a no-op guarded in the store itself, not just the UI.
- **Display:** `SelectedProfilesPanel` — a sticky sidebar showing avatar, name, follower count, platform badge, and a link to the profile, plus a "clear all" action.
- **Remove:** per-item remove button (`removeProfile`) and a bulk "clear all" (`clearProfiles`).
- **Persistence:** the store is wrapped in `persist`, so the list survives a full page refresh via `localStorage`. (See Trade-offs — this is per-browser, not per-account.)

### 5. Code quality / structure
- Introduced `src/store/` for state, kept `utils/` for pure helpers (`dataHelpers.ts`, `formatters.ts`, `profileLoader.ts`), and split UI into small single-purpose components (`PlatformBadge`, `VerifiedBadge`, `AddToListButton`, `SelectedProfilesPanel`) instead of inlining logic in pages.
- Stronger typing in `types/index.ts`: added a `RawUserProfileSummary` (`Partial<UserProfileSummary>` + a few platform-specific optional fields) to model the *actual* shape of the raw JSON before normalization, separate from the normalized `UserProfileSummary` the rest of the app consumes. `dataHelpers.ts` normalizes every record on load (fallback username/user_id chain, `Boolean(is_verified)`, etc.) so downstream components never need defensive `?? ""` checks.
- Removed duplicate formatting/label logic (see bug list above) in favor of single-source-of-truth utils.
- `npm run lint` passes with zero errors/warnings; `npm run build` (`tsc -b && vite build`) completes cleanly.

### 6. Performance
- `ProfileCard` wrapped in `React.memo` so the list doesn't re-render every card when unrelated state (e.g. the selected-list panel) changes.
- `SearchPage` uses `useMemo` for derived data (`extractProfiles`, `filterProfiles`, total-followers/avg-engagement stats) and `useDeferredValue` on the search query so typing doesn't block re-rendering the (larger) result list on every keystroke.
- Profile detail JSON is loaded lazily per-username via `import.meta.glob`, which Vite code-splits — confirmed in the production build output, where each influencer's detail JSON ships as its own chunk instead of bloating the main bundle.
- Zustand selectors are scoped to the specific slice each component needs (e.g. `state.profiles.length` in the header vs. the full `profiles` array in the panel), avoiding unnecessary re-renders on unrelated store updates.
- Images use `loading="lazy"`.

### 7. Libraries added
- **[zustand](https://github.com/pmndrs/zustand)** (+ its bundled `persist` middleware) — required by the assignment for state management; `persist` gets list persistence "for free" instead of hand-rolling `localStorage` read/write effects.
- **[lucide-react](https://lucide.dev/)** — lightweight icon set used throughout instead of raw SVGs or emoji, for consistent sizing/stroke and built-in `aria-hidden` friendliness.
- **Removed:** `react-beautiful-dnd` (unused, and no longer maintained/compatible with React 19 concurrent features — nothing in the assignment needed drag-and-drop, so it wasn't replaced with anything).
- **[vitest](https://vitest.dev/) + [@testing-library/react](https://testing-library.com/react)** (dev dependencies) — for the bonus test suite; see "Bonus: tests" below.

### Bonus: tests
Added [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react) (28 tests, 4 files):
- `src/store/selectedProfiles.test.ts` — add/dedupe/remove/clear, cross-platform distinctness, `localStorage` persistence.
- `src/utils/dataHelpers.test.ts` — case- and diacritic-insensitive search, name-vs-username matching, per-platform data normalization.
- `src/utils/formatters.test.ts` — number/engagement-rate/platform-name formatting, including a regression test for the `×10000` engagement-rate bug from the original code.
- `src/components/AddToListButton.test.tsx` — clicking adds the profile to the store and the button becomes disabled/"Added".

```bash
npm run test        # run once (CI mode)
npm run test:watch  # watch mode
```

## Accessibility
- Decorative icons/images marked `aria-hidden="true"` / empty `alt=""`, with the accessible name coming from adjacent text or the button's `aria-label`.
- Real `<button>`/`<a>` elements for every interactive control (no `div onClick`), visible `focus-visible` rings, and `aria-pressed` on the platform toggle buttons.
- Search input has an associated `<label>` (visually hidden) rather than relying on `placeholder` alone.
- Semantic structure: `<article>` for cards, `<dl>`/`<dt>`/`<dd>` for stat pairs, `<aside>`/`<section>` landmarks with `aria-label`s.
- Loading state uses a skeleton rather than a layout-shifting spinner-then-content jump.

## Assumptions
- The assignment brief mentions replacing "React Context" with Zustand, but the starter code provided didn't contain a Context implementation — I treated this as "use Zustand for the cross-page selected-list state" rather than a literal migration, since that's the only state in the app that's genuinely shared across routes.
- No backend/API exists for the "list" — "persistent after page refresh" is implemented via `localStorage`, not a server-side account/list. This matches the scope of the assignment (all data is static JSON).
- Platform on the detail page is inferred from the route's `?platform=` query param (falling back to the JSON's own `type` field), since the detail JSON files don't consistently self-report platform in a way that matches the `Platform` union.
- Treated `SearchBar.tsx` as intentionally-planted dead code (never imported) rather than something to preserve, since `PlatformFilter` already owns the search input.

## Trade-offs
- **Persistence is per-browser (`localStorage`), not per-user/account** — there's no auth or backend in scope, so this was the pragmatic choice over building a mock API layer.
- **No virtualization on the results list.** Each platform's dataset is small (10 profiles), so `react-window`/`react-virtual` would be premature optimization; `memo` + `useMemo`/`useDeferredValue` cover the actual perf need here.
- **Test coverage is intentionally focused, not exhaustive.** Vitest + React Testing Library cover the store logic, search normalization, formatters, and the Add-to-List flow — the highest-risk/highest-value areas — rather than every component.
- **Not deployed.** Kept in scope to the local build; deployment (Vercel/Netlify/GitHub Pages) would be a quick follow-up.

## Remaining Improvements
- Broaden test coverage to `SearchPage`/`ProfileDetailPage` integration flows and `PlatformFilter`.
- Deploy to Vercel/Netlify and link the live URL here.
- List virtualization if/when the dataset size grows beyond the current fixed sample sets.
- Sorting/filtering on the Selected List panel (by platform, follower count) once lists grow larger.
- Replace the `localStorage`-only persistence with a real backend list if this moves beyond a take-home scope.

## Scripts

| Command         | Description               |
| ---------------- | -------------------------- |
| `npm run dev`    | Start development server   |
| `npm run build`  | Production build            |
| `npm run lint`   | Run ESLint                  |
