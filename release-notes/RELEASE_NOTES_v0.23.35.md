# Stream Shell 0.23.35

- Removing a linked TMDB and AniList card submits both changes in one worker storage call.
- Watchlist and External Library share a queue so concurrent edits use the latest saved data.

Apply over 0.23.34 and reload the extension.
