# Recipedia code quality audit

The baseline was the staged architecture refactor plus the working tree at the start of this pass. The audit covered routes, feature and shared components, hooks, request and storage code, form schemas, UI primitives, styles, assets, configuration, tests, documentation, and declared dependencies. Existing staged changes were preserved.

## Findings and changes

| Priority | Affected code | Problem and change | Risk and validation |
| --- | --- | --- | --- |
| P0 | Auth login form, API callers | The login form printed its full values to the console, including the password. Debug logs were removed. Request diagnostics now prefer error codes or names because Axios error objects can include headers and request data. | Low behavior risk. Re-audited console calls and exercised auth and request paths. |
| P1 | Axios client, auth provider | An expired request could clear storage while leaving the signed-in React UI visible. The client now signals the provider when it removes the current matching token. A stale rejection leaves a renewed session intact. | Session-sensitive. Loopback tests checked current, stale, repeated, and unauthenticated 401 responses. Browser smoke exercised initial authenticated session loading. |
| P1 | Email verification, auth forms, avatar customizer | Strict Mode could submit the one-time verification token twice, and delayed route changes could fire after the user left. Verification shares the in-flight request across effect replays. A common navigation hook cancels pending redirects on unmount and replaces earlier timers. | Medium risk around navigation. Headless Edge confirmed a single verification request and cancellation after leaving the page. Other redirect destinations and delays were reviewed in source. |
| P1 | Search bar, recipe reads | The debounce created an abort controller without passing its signal to Axios. Older responses could replace newer suggestions. Requests now use the signal and ignore aborted completions. Suggestions are keyboard-focusable buttons. | Low API risk. Loopback cancellation and headless out-of-order responses passed. |
| P1 | Profile route, remix form, recipe detail, notification popover | Route changes and page changes could leave obsolete reads running. Added cancellation for relevant reads. Notification pagination previously launched a request inside a React state updater and advanced before success. It now guards one active read and advances on success. Deleting the sole comment on a later page requests the previous page directly. | Medium interaction risk. Verified profile and remix rendering, remix prefill, and the comment/remix HTTP pagination contracts. Live notification scroll and deletion flows remain unverified. |
| P1 | Recipe forms, ingredient fields | Create and remix recorded an invalid file before validation, carried separate upload state, and could throw on empty selection. Create, edit, and remix now use the form value for submission and share cancellable previews. Create and remix share cover checks. Ingredient selects follow form resets. Edit retains its existing acceptance rules. | Medium form risk. Browser covered rejected and accepted covers, preview, and remix prefill. Tests covered file type and size boundaries, ingredient schemas, and creation, update, and remix multipart fields. |
| P1 | Music player, recipe timer | Rejected media playback left the music UI in a playing state. Timer playback ran inside a state updater, which React can replay, and reset used a stale duration. Playback effects now handle rejected promises and timer effects clean up scheduled work and audio. | Medium media risk. Muted headless playback advanced and paused successfully. Audible timer and alert output were unverified. |
| P2 | Dashboard totals and interaction chart | The summary cards independently fetched the same endpoint. They now share a single totals request. The chart retains its distinct date-range request, cancels stale reads, and uses a lookup for daily rows. | Low API risk. Browser confirmed one totals request and rendered the chart page with fixture data. |
| P2 | Assets, styles, imports, tooling | Removed unreachable imports and commented markup, four unreferenced media files, the unused Nunito import and animation, and the unreferenced app TS config. Removed the redundant direct declaration of baseline-browser-mapping. Browserslist still resolves its existing transitive copy. | Checked route, module and asset references, CSS usage, package scripts, manifests, and production output. Clean dependency installation was unverified because the sandbox npm cache lacks an optional Tailwind binary package. |
| P3 | Recipe detail and export utility | The recipe detail route loaded PDF and image export libraries before the user requested an export. Export handlers now load them on demand, with loading state reset on errors. | Export implementation and options were retained. Verified production chunk separation and route rendering. Actual generated PDF and image files remain unverified. |
| P4 | Date formatting, shared controls and docs | Relative times between 30 and 59 seconds showed “0 minutes ago.” Fixed the boundary and added names for icon-only search, notification, and music buttons. Updated the README to reflect the actual table implementation and shared hooks. | Relative-date tests passed. Browser verified responsive search visibility at 390 and 1280 pixels and the dark-mode token switch. |

## Before and after

Source lines count physical JS, JSX, TS, and TSX lines in src, including comments and internal blank lines. Production JavaScript counts raw bytes from all emitted JS chunks, including lazy chunks, and excludes styles and media. Duplication counts cover the six verified findings listed below.

| Metric | Before | After | Change |
| --- | ---: | ---: | ---: |
| Source modules | 113 | 117 | +4 |
| Source lines | 10,946 | 10,842 | −104 |
| Confirmed unused files in the audit scope | 5 | 0 | −5 |
| Confirmed unused media bytes in the source tree | 3,500,778 | 0 | −3,500,778 |
| Targeted duplication findings | 6 | 0 outstanding | −6 |
| ESLint errors | 0 | 0 | 0 |
| ESLint warnings | 0 | 0 | 0 |
| Direct runtime and development dependencies | 54 | 53 | −1 |
| Total production JavaScript | 1,993,953 B | 1,995,954 B | +2,001 B |
| Largest production chunk | 767,954 B | 768,882 B | +928 B |
| Recipe-detail route chunk | 441,671 B | 31,789 B | −409,882 B |
| Passing tests reported by Node | 6 | 9 | +3 |

The duplication count covers cover validation, image previews, delayed navigation, dashboard totals requests, the intermediate comment-page request after deletion, and repeat notification pagination. The export chunk is 410,681 bytes and loads when requested. The byte measurements describe build output. No page-load latency was measured.

## Regression checks and remaining work

- ESLint, Node tests, production build, manifest and lockfile consistency, and both Git whitespace checks passed. An AST-based scan resolved all 394 local imports, found no cycles, and matched all 15 route paths to the baseline.
- Headless Edge verified search ordering, one-time verification, redirect cleanup, fixture-backed session rendering, the single analytics totals request, profile and recipe rendering, remix prefill, file rejection and preview, responsive search visibility, the dark theme token, and muted audio playback and pause.
- Browser-data freshness and the main chunk size still produce the baseline build warnings. Review the main bundle with a production network trace before adding more route splitting. Keep current retries and caching behavior until there is evidence for a change.
- The customized shadcn surface and its tooling dependencies were retained. The chart uses CSS generated from in-source chart configuration. Base URL fallback, page sizes, debounce, timer defaults, and redirect delays still serve their existing local purposes.
- Create and remix retain their current required cover behavior. Editing retains its distinct optional image and ingredient rules. Frontend checks help users select supported files. Upload and authorization enforcement belong to the backend.
- Remaining runtime checks include live sign-in and password reset, user and recipe mutations, long notification lists, export downloads, audible alarms, and screenshot comparisons across layouts and themes. The repository has no standalone TypeScript check. Existing JWT storage and backend response conventions were preserved.
