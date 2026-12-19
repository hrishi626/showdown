# Implementation status

| Milestone | State |
|---|---|
| 1 Foundation (Vite/React/TS/Tailwind, design tokens, landing, nav) | Built; production build passes |
| 2 Playable game (Daily 7Q, Endless, scoring, results) | Built, client-side only; unit tests pass (scoring, daily selection, endless); not yet checked on real devices |
| 3 Supabase (schema, auth, persistence) | Not started |
| 4 Leaderboards, profiles, streaks, archive | Not started |
| 5 Automated generation + midnight IST publication | Not started |
| 6 Multiplayer | Not started |
| 7 Deployment | Workflow written (`deploy.yml`); never run, so Pages deployment is untested |

## Known limitations (honest list)
- Answers ship in the browser bundle, so scores are NOT tamper-proof yet. Server-side validation arrives in Milestone 3.
- Daily attempt is stored in localStorage only (clearing storage resets it).
- The 18 seed questions are **unverified drafts** written from general knowledge and still need checking against a trusted source before they count as verified.
- Rarity rates are provisional difficulty estimates (0.85 / 0.55 / 0.25), not player data.
- Nav only contains working pages; Auth, leaderboards, multiplayer, archive, profile, settings are not built.
