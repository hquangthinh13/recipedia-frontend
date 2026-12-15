# Recipedia architecture refactor

## Findings and changes

- The app root rendered navigation and decided which routes displayed it. The app shell now owns those presentation decisions. The router still supplies the timer navbar for recipe detail.
- The route tree contained a homepage card and embedded domain forms, validation, dialogs, and full feature views. The card, forms, recipe views, and avatar customizer moved to their features. The profile route composes the profile summary, connection dialog, recipe collections, and shared recipe editor.
- Session access was in the shared hooks directory. The auth feature now owns its hook, provider, schemas, and requests. The root providers module registers the feature provider.
- Recipe, user, and music modules had uncategorized feature files. Feature components, schemas, constants, providers, and utilities now have explicit locations. The music catalog moved out of media assets.
- Feature components and routes previously issued Axios calls directly. Auth, recipe, and user request functions now live in their owning API directories. Callers still handle responses, loading state, and navigation.

## Relocations

Paths are relative to `src/`. The original paths refer to the working tree at the start of this pass.

| Original path | Final path | Rationale |
| --- | --- | --- |
| `app/navbar.jsx` | `components/layouts/navbar.jsx` | Provides global navigation and composes recipe search, timer, auth, and notifications. |
| `app/app.jsx (shell portion)` | `components/layouts/app-shell.jsx` | Owns shared chrome and visibility based on location. The original file remains the composition root. |
| `pages/home/home-link-card.jsx` | `features/home/components/home-link-card.jsx` | Renders homepage shortcuts with homepage-specific imagery. |
| `hooks/use-auth.js` | `features/auth/hooks/use-auth.js` | Provides the authentication context and session hook. |
| `features/auth/auth-provider.jsx` | `features/auth/providers/auth-provider.jsx` | Manages session state and current-user loading. |
| `features/music/format-time.js` | `features/music/utils/format-time.js` | Formats playback progress. |
| `features/music/music-player-horizontal.jsx` | `features/music/components/music-player-horizontal.jsx` | Renders playback controls. |
| `assets/songs/songList.js` | `features/music/constants/song-list.js` | Defines track order, titles, artists, and artwork associations. |
| `features/recipes/ingredient-units.js` | `features/recipes/constants/ingredient-units.js` | Supplies measurement options to forms and validation. |
| `features/recipes/recipe-labels.js` | `features/recipes/constants/recipe-labels.js` | Maps recipe enums to display labels. |
| `features/recipes/recipe-export.js` | `features/recipes/utils/recipe-export.js` | Exports recipe cards and ingredient lists. |
| `features/recipes/components/searchbar.jsx` | `features/recipes/components/search-bar.jsx` | Uses the same kebab-case convention as other component files. |
| `features/users/format-follower-count.js` | `features/users/utils/format-follower-count.js` | Formats a profile statistic. |
| `features/users/get-total-likes.js` | `features/users/utils/get-total-likes.js` | Aggregates likes for the profile summary. |
| `lib/avatarModifier.js` | `features/users/utils/avatar-modifier.js` | Owns the chef-avatar URL transformations. |
| `lib/formatDate.js` | `lib/format-date.js` | Keeps general-purpose date formatting in the shared library under a kebab-case filename. |
| `pages/profile-page.jsx` | `pages/users/profile-page.jsx` | Composes the user profile and its recipe collections. |
| `pages/user-dashboard.jsx` | `pages/users/user-dashboard-page.jsx` | Groups analytics with user routes and applies the page filename convention. |
| `pages/authentication/email-verification-page.jsx` | `pages/auth/email-verification-page.jsx` | Groups the token-based route with the auth feature. |
| `pages/authentication/log-in-page.jsx` | `pages/auth/log-in-page.jsx` | Registers the auth route and composes its form. |
| `pages/authentication/log-in-page.jsx (form)` | `features/auth/components/login-form.jsx` | Owns auth form state, submission handling, and presentation. |
| `pages/authentication/sign-up-page.jsx` | `pages/auth/sign-up-page.jsx` | Registers the auth route and composes its form. |
| `pages/authentication/sign-up-page.jsx (form)` | `features/auth/components/sign-up-form.jsx` | Owns auth form state, submission handling, and presentation. |
| `pages/authentication/sign-up-page.jsx (schema)` | `features/auth/schemas/sign-up-schema.js` | Owns validation rules in the auth feature. |
| `pages/authentication/forgot-password-page.jsx` | `pages/auth/forgot-password-page.jsx` | Registers the auth route and composes its form. |
| `pages/authentication/forgot-password-page.jsx (form)` | `features/auth/components/password-reset-request-form.jsx` | Owns auth form state, submission handling, and presentation. |
| `pages/authentication/forgot-password-page.jsx (schema)` | `features/auth/schemas/password-reset-request-schema.js` | Owns validation rules in the auth feature. |
| `pages/authentication/new-password-page.jsx` | `pages/auth/new-password-page.jsx` | Registers the auth route and composes its form. |
| `pages/authentication/new-password-page.jsx (form)` | `features/auth/components/new-password-form.jsx` | Owns auth form state, submission handling, and presentation. |
| `pages/authentication/new-password-page.jsx (schema)` | `features/auth/schemas/new-password-schema.js` | Owns validation rules in the auth feature. |
| `pages/authentication/verify-code-page.jsx` | `pages/auth/verify-code-page.jsx` | Registers the auth route and composes its form. |
| `pages/authentication/verify-code-page.jsx (form)` | `features/auth/components/verify-code-form.jsx` | Owns auth form state, submission handling, and presentation. |
| `pages/authentication/verify-code-page.jsx (schema)` | `features/auth/schemas/verification-code-schema.js` | Owns validation rules in the auth feature. |
| `pages/authentication/verify-reset-code-page.jsx` | `pages/auth/verify-reset-code-page.jsx` | Registers the auth route and composes its form. |
| `pages/authentication/verify-reset-code-page.jsx (form)` | `features/auth/components/verify-reset-code-form.jsx` | Owns auth form state, submission handling, and presentation. |
| `pages/authentication/verify-reset-code-page.jsx (schema)` | `features/auth/schemas/verification-code-schema.js` | Owns validation rules in the auth feature. |
| `pages/create-recipe-page.jsx` | `pages/recipes/create-recipe-page.jsx` | Registers the domain route and supplies route parameters where needed. |
| `pages/create-recipe-page.jsx (feature view)` | `features/recipes/components/create-recipe-form.jsx` | Owns the recipe creation form. |
| `pages/create-remix-page.jsx` | `pages/recipes/create-remix-page.jsx` | Registers the domain route and supplies route parameters where needed. |
| `pages/create-remix-page.jsx (feature view)` | `features/recipes/components/create-remix-form.jsx` | Owns the recipe remix form and parent prefill. |
| `pages/feed-page.jsx` | `pages/recipes/feed-page.jsx` | Registers the domain route and supplies route parameters where needed. |
| `pages/feed-page.jsx (feature view)` | `features/recipes/components/recipe-feed.jsx` | Owns the recipe listing, filters, and interactions. |
| `pages/recipe-detail-page.jsx` | `pages/recipes/recipe-detail-page.jsx` | Registers the domain route and supplies route parameters where needed. |
| `pages/recipe-detail-page.jsx (feature view)` | `features/recipes/components/recipe-detail.jsx` | Owns the recipe detail, comments, remixes, and exports. |
| `pages/avatar-customizer-page.jsx` | `pages/users/avatar-customizer-page.jsx` | Registers the domain route and supplies route parameters where needed. |
| `pages/avatar-customizer-page.jsx (feature view)` | `features/users/components/avatar-customizer.jsx` | Owns the chef avatar editing and preview. |
| `pages/profile-page.jsx (profile summary)` | `features/users/components/profile-header.jsx` | Renders profile identity, counts, and follow actions. |
| `pages/profile-page.jsx (connections dialog)` | `features/users/components/profile-connections-dialog.jsx` | Renders followers and following lists. |
| `pages/profile-page.jsx and pages/feed-page.jsx (edit dialog)` | `features/recipes/components/edit-recipe-dialog.jsx` | Provides the shared recipe editor dialog. |
| `assets/images/GitHub-logo.svg` | `assets/images/github-mark.svg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/images/Recipedia-logo-square.svg` | `assets/images/recipedia-logo.svg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/images/Recipedia_Pattern.svg` | `assets/images/recipedia-pattern.svg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/images/Recipedia_Pattern_Mobile.svg` | `assets/images/recipedia-pattern-mobile.svg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/12DP.jpg` | `assets/songs/12-dancing-princesses.jpg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/12DP.mp3` | `assets/songs/12-dancing-princesses.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/ALittleLove.jpg` | `assets/songs/a-little-love.jpg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/ALittleLove.mp3` | `assets/songs/a-little-love.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/Dong.jpeg` | `assets/songs/dong-cover.jpeg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/Dong.mp3` | `assets/songs/dong-track.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/MysteriousPower.jpg` | `assets/songs/mysterious-power.jpg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/MysteriousPower.mp3` | `assets/songs/mysterious-power.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/TheFateOfOphelia.mp3` | `assets/songs/the-fate-of-ophelia.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/TheFateOfOphelia.webp` | `assets/songs/the-fate-of-ophelia.webp` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/VuTruCoBay.jpg` | `assets/songs/vu-tru-co-bay.jpg` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/VuTruCoBay.mp3` | `assets/songs/vu-tru-co-bay.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/Wood.mp3` | `assets/songs/wood-track.mp3` | Standardizes the asset filename. File contents match the baseline. |
| `assets/songs/Wood.webp` | `assets/songs/wood-cover.webp` | Standardizes the asset filename. File contents match the baseline. |

## Dependency verification and retained interfaces

- Checked 113 source modules and 383 local import edges with case-sensitive path resolution. Every local import resolved. The module graph and feature graph were acyclic and followed the documented dependency directions.
- Recipes and users use the auth hook for identity and session state. The remix card calls the user feature’s avatar URL transformer so chef-avatar rules have one owner. Those are the only direct cross-feature relationships.
- Profile and Home compose multiple domains at the route layer. The recipe detail view receives navigation as a prop so the navbar appears at the same point in its loading lifecycle.
- The shared Axios client retains bearer-token attachment, stale-response protection, and global error handling. These rules apply to every request. The client has no dependency on a feature module.
- shadcn uses its existing TypeScript primitives, utility location, and CLI aliases. The shared hooks alias remains available for future generic hooks. The source tree has no empty hooks directory.

## Validation

| Check | Baseline | Final |
| --- | --- | --- |
| `npm run lint` | Passed | Passed with no warnings |
| `npm run build` | Passed | Passed with the same outdated browser-data and large-chunk warnings |
| `npm test` | 6 passed | 6 passed |
| Extracted API modules | Inlined requests | 27 additional loopback cases passed for methods, URLs, query strings, bearer headers, request bodies, and Axios response handling |
| Route registrations | 15 paths | All 15 matched the baseline in order. Each registered page mapped to one source entry point. |
| Browser smoke | | Headless Edge rendered the expected initial or fallback view for all 15 routes across two runs. The remix fixture also confirmed parent prefill and the missing-parent redirect. |
| Media and styles | Baseline build | All 27 source media assets matched by content. The generated CSS content hash matched the baseline. |
| Git whitespace checks | Existing staged patch checked | Staged and unstaged diff checks passed |

Live backend integration, authenticated end-to-end flows, visual comparisons at responsive breakpoints and in dark mode, actual audio playback, and generated PDF and image output were unverified. The repository has no standalone type-check command.

## Final source tree

```text
src/
├── app/
│   ├── app.jsx
│   ├── providers.jsx
│   └── router.jsx
├── assets/
│   ├── images/
│   │   ├── github-mark.svg
│   │   ├── kitchen.jpg
│   │   ├── overcooked0.jpg
│   │   ├── overcooked1.jpg
│   │   ├── overcooked2.jpg
│   │   ├── overcooked3.jpg
│   │   ├── overcooked4.jpg
│   │   ├── overcooked5.jpg
│   │   ├── recipedia-logo.svg
│   │   ├── recipedia-pattern-mobile.svg
│   │   └── recipedia-pattern.svg
│   ├── sfx/
│   │   ├── ring.wav
│   │   └── tick.wav
│   └── songs/
│       ├── 12-dancing-princesses.jpg
│       ├── 12-dancing-princesses.mp3
│       ├── a-little-love.jpg
│       ├── a-little-love.mp3
│       ├── dong-cover.jpeg
│       ├── dong-track.mp3
│       ├── mysterious-power.jpg
│       ├── mysterious-power.mp3
│       ├── the-fate-of-ophelia.mp3
│       ├── the-fate-of-ophelia.webp
│       ├── vu-tru-co-bay.jpg
│       ├── vu-tru-co-bay.mp3
│       ├── wood-cover.webp
│       └── wood-track.mp3
├── components/
│   ├── common/
│   │   ├── pattern.jsx
│   │   ├── scroll-to-top-button.jsx
│   │   └── spinner.jsx
│   ├── layouts/
│   │   ├── app-shell.jsx
│   │   └── navbar.jsx
│   └── ui/
│       ├── avatar.tsx
│       ├── badge.tsx
│       ├── button-group.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── carousel.tsx
│       ├── chart.tsx
│       ├── checkbox.tsx
│       ├── command.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── empty.tsx
│       ├── form.tsx
│       ├── hover-card.tsx
│       ├── input-otp.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── navigation-menu.tsx
│       ├── pagination.tsx
│       ├── popover.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── skeleton.tsx
│       ├── slider.tsx
│       ├── sonner.tsx
│       ├── spinner.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       ├── textarea.tsx
│       └── tooltip.tsx
├── features/
│   ├── auth/
│   │   ├── api/
│   │   │   └── auth-requests.js
│   │   ├── components/
│   │   │   ├── login-form.jsx
│   │   │   ├── new-password-form.jsx
│   │   │   ├── password-reset-request-form.jsx
│   │   │   ├── sign-up-form.jsx
│   │   │   ├── verify-code-form.jsx
│   │   │   └── verify-reset-code-form.jsx
│   │   ├── hooks/
│   │   │   └── use-auth.js
│   │   ├── providers/
│   │   │   └── auth-provider.jsx
│   │   └── schemas/
│   │       ├── login-form-schema.js
│   │       ├── new-password-schema.js
│   │       ├── password-reset-request-schema.js
│   │       ├── sign-up-schema.js
│   │       └── verification-code-schema.js
│   ├── home/
│   │   └── components/
│   │       └── home-link-card.jsx
│   ├── music/
│   │   ├── components/
│   │   │   └── music-player-horizontal.jsx
│   │   ├── constants/
│   │   │   └── song-list.js
│   │   └── utils/
│   │       └── format-time.js
│   ├── recipes/
│   │   ├── api/
│   │   │   ├── recipe-pagination.js
│   │   │   ├── recipe-reads.js
│   │   │   └── recipe-writes.js
│   │   ├── components/
│   │   │   ├── create-recipe-form.jsx
│   │   │   ├── create-remix-form.jsx
│   │   │   ├── edit-recipe-dialog.jsx
│   │   │   ├── edit-recipe-form.jsx
│   │   │   ├── ingredient-fields.jsx
│   │   │   ├── ingredient-pdf-renderer.jsx
│   │   │   ├── recipe-card-horizontal.jsx
│   │   │   ├── recipe-card-preview.jsx
│   │   │   ├── recipe-card-remix.jsx
│   │   │   ├── recipe-card-small.jsx
│   │   │   ├── recipe-card.jsx
│   │   │   ├── recipe-detail.jsx
│   │   │   ├── recipe-feed.jsx
│   │   │   ├── recipe-pagination.jsx
│   │   │   ├── search-bar.jsx
│   │   │   ├── timer.jsx
│   │   │   └── user-comment.jsx
│   │   ├── constants/
│   │   │   ├── ingredient-units.js
│   │   │   └── recipe-labels.js
│   │   ├── hooks/
│   │   │   └── use-recipe-listing.js
│   │   ├── schemas/
│   │   │   └── recipe-form-schema.js
│   │   └── utils/
│   │       └── recipe-export.js
│   └── users/
│       ├── api/
│       │   └── user-requests.js
│       ├── components/
│       │   ├── analytics-card.jsx
│       │   ├── avatar-customizer.jsx
│       │   ├── notification-popover.jsx
│       │   ├── preview-user-card.jsx
│       │   ├── profile-connections-dialog.jsx
│       │   ├── profile-header.jsx
│       │   ├── user-card.jsx
│       │   ├── user-interaction-data-card.jsx
│       │   └── user-list.jsx
│       └── utils/
│           ├── avatar-modifier.js
│           ├── format-follower-count.js
│           └── get-total-likes.js
├── lib/
│   ├── api.js
│   ├── format-date.js
│   └── utils.ts
├── main.jsx
├── pages/
│   ├── auth/
│   │   ├── email-verification-page.jsx
│   │   ├── forgot-password-page.jsx
│   │   ├── log-in-page.jsx
│   │   ├── new-password-page.jsx
│   │   ├── sign-up-page.jsx
│   │   ├── verify-code-page.jsx
│   │   └── verify-reset-code-page.jsx
│   ├── home-page.jsx
│   ├── recipes/
│   │   ├── create-recipe-page.jsx
│   │   ├── create-remix-page.jsx
│   │   ├── feed-page.jsx
│   │   └── recipe-detail-page.jsx
│   └── users/
│       ├── avatar-customizer-page.jsx
│       ├── profile-page.jsx
│       └── user-dashboard-page.jsx
└── styles/
    └── globals.css
```
