// RentDue ($RENT) — one-line memecoin pitch entry.
// Plain TypeScript runnable directly with `node main.ts` (Node stdlib only,
// no external imports). Prints the entry byte-identically to entry.txt,
// with no trailing newline.

const CAP: number = 160;

const entry: string =
  "RentDue ($RENT): stake it and the 1st auto-debits your wallet like a landlord — the one deadline that never rugged anyone, it just collects, on schedule.";

// Validate against the bounty cap before emitting anything: the pitch must
// be a single non-empty line of at most 160 characters, with no padding.
function validate(text: string): void {
  const charCount: number = [...text].length;
  if (charCount === 0) {
    process.stderr.write("entry must not be empty\n");
    process.exit(1);
  }
  if (charCount > CAP) {
    process.stderr.write(`entry too long: ${charCount}/${CAP} characters\n`);
    process.exit(1);
  }
  if (text.includes("\n") || text.includes("\r")) {
    process.stderr.write("entry must be a single line\n");
    process.exit(1);
  }
  if (text !== text.trim()) {
    process.stderr.write("entry must not have leading/trailing whitespace\n");
    process.exit(1);
  }
}

function main(): void {
  validate(entry);
  // No trailing newline: stdout must match entry.txt byte for byte.
  process.stdout.write(entry);
}

main();
