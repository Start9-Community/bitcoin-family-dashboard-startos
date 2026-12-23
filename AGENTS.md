# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Never edit the `bitcoin-family-dashboard/` submodule here** — page fixes go to
  <https://github.com/wahidsaleemi/bitcoin-family-dashboard> and this repo moves the pin;
  `wallet-helper/` is this package's own code and is edited here.
- **Put nothing that must stay private in `config.json`** — nginx serves it to the browser verbatim
  (`location = /config.json` in `nginx-templates/default.conf.template`).
- **Keep `timestamp: 0` on the bitcoind descriptor import** — `'now'` looks faster but
  silently drops every pre-existing coin.
