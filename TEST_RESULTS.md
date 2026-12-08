# Test Results

Verified locally on 2026-12-08 (Node v24.22.1), in this package directory.

## Entry

```
RentDue ($RENT): stake it and the 1st auto-debits your wallet like a landlord — the one deadline that never rugged anyone, it just collects, on schedule.
```

- Character count: **153 / 160** (cap respected, 7 characters to spare)
- Lines: **1** (single line, no `\n` or `\r`)
- Trailing newline in `entry.txt`: **none**
- `entry.txt` size: **155 bytes** (the em dash `—` is 3 bytes in UTF-8,
  so 153 characters = 155 bytes)

## Run

```sh
$ node main.ts
RentDue ($RENT): stake it and the 1st auto-debits your wallet like a landlord — the one deadline that never rugged anyone, it just collects, on schedule.
$ echo $?
0
```

- `node main.ts` exit code: **0**
- stdout size: **155 bytes**, no trailing newline
- `cmp` of stdout against `entry.txt`: **identical** (byte for byte)
- SHA-256 of both `entry.txt` and stdout:
  `ed21a93682e039da5f133526f129dc936f7bf64dd9b11ea8dfe7aae840a62b39`
- `main.ts` validates the 160-character cap, single-line shape, non-empty
  content, and no leading/trailing whitespace before printing; it uses only
  the Node standard library (no external imports).

## Package checks

- `.makefun/owner.json`: **58 bytes** (`wc -c`)
- Live make.fun badges in `README.md`: **3** (`grep -c 'make.fun/badge'`)
- File modes: **644** for `entry.txt`, `main.ts`, `README.md`, `LICENSE`,
  `prompt.txt`, and `.makefun/owner.json`

All checks pass.
