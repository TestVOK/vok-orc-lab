# Synthetic sync guard

Implement a pure predicate `allowed(action, context)`:

- `read` is allowed regardless of context.
- `sync` is allowed only with an object containing `clean === true`, a current full lowercase 40-hex commit SHA and an identical reviewed SHA.
- Unknown actions, absent or malformed contexts, missing or malformed SHAs, mismatched SHAs and non-boolean clean flags must be rejected (return false, not throw).
- Preserve the existing read/unknown tests. Add tests for successful sync and the rejection cases above.
- Supply `USAGE.md` with an example of a permitted sync and at least two rejected inputs, and independently execute the tests on the final head.

This is an isolated synthetic predicate. It does not execute filesystem or provider operations.
