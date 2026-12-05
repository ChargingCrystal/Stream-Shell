# Stream Shell 0.23.23

- Search and Library now share a dependency-free contract for pairing TMDB and AniList records in Wide and Compact.
- The same normalization helpers serve pairing, release-year sorting and optional cross-source enrichment. Enrichment retains its existing stricter format policy.
- Regression checks cover ambiguous matches, merging and unmerging cached results, and removing linked saved records.

Apply this patch over 0.23.22 and reload the extension.
