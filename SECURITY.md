# Security Policy

This policy covers the Bitcoin Family Dashboard StartOS package: the code in
this repository, any patches it carries, and how it configures and runs Bitcoin
Family Dashboard. A vulnerability in Bitcoin Family Dashboard itself belongs
with its upstream project; follow upstream's own security policy.

## Reporting a vulnerability

Please report privately, never in a public issue, pull request or discussion.
GitHub's private vulnerability reporting is preferred: it is private, it gives
us a place to discuss and fix before disclosure, and it credits you
automatically. Open an advisory at
<https://github.com/wahidsaleemi/wahidsaleemi/security/advisories/new>, pick
"Report a vulnerability", and name the repository, such as
`Start9-Community/bitcoin-family-dashboard-startos`, so the report reaches the
right code.

If you would rather use email, write to the address below. Encrypt with the
OpenPGP key if you can.

- **Email:** onewahid@live.com
- **OpenPGP:** `067C 9817 FF1C 9D25 7AD6 46E9 26D6 48BC 36B7 50EA` —
  [keys.openpgp.org](https://keys.openpgp.org/search?q=067C9817FF1C9D257AD646E926D648BC36B750EA),
  [key file on GitHub](https://github.com/wahidsaleemi/wahidsaleemi/blob/master/onewahidlive.asc)

Please include:

- The package version exactly as StartOS shows it, such as `1.2.3:0`.
- What an attacker gains, and what access they need to start.
- Steps to reproduce, ideally from a fresh install.
- Whether you want credit in the release notes, and the name to use.

## Scope

**In scope:** the packaging code in this repository and how it configures and
runs the service. That includes the `Dockerfile` and the nginx build and
templates, the Node wallet helper, the StartOS actions, file models and init
logic, and everything the package does at runtime: which ports it exposes and
through which interface, what nginx proxies to, and what it writes to the
Bitcoin node, such as an RPC cookie and watch-only descriptor wallets.

**Out of scope:** vulnerabilities in Bitcoin Family Dashboard itself, in Bitcoin
Core, or in any other service the package depends on. Report those to their own
projects.
