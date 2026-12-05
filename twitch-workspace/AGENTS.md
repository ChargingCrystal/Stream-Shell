# twitch-workspace ownership

Owns Twitch workspace HTML surfaces and script/style attachment. Automation and provider logic live in ../providers/player; window orchestration lives in ../background/src/05aa-twitch-workspace-v2.js. Use runtime messages and existing slot identifiers. Do not duplicate autojoin/recovery here. Keep hidden/covered-window behavior and disposal contracts.
