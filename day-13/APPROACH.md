 
# Approach — Argument Parser

1. Start by checking the first argument: if it doesn't start with `--`, treat it as the command; otherwise, keep the command as null.
2. Loop through the remaining arguments and identify flags, positional arguments, and the special `--` separator.
3. For flags, handle `--key=value` and `--key value`. Check the booleans array to decide whether a flag should take a value or be set to true.
4. Return an object containing the command, positional arguments, and flags.


# Approach — string formatting, derived widths

1. Calculate the column widths dynamically based on the task IDs and statuses, with minimum widths for the headers.
2. Format the header and separator using `padStart()`, `padEnd()`, and `repeat()`.
3. Loop through the tasks and format each row with its ID, status, and title.
4. Add `[x]` for completed tasks and `[ ]` for unfinished tasks, then join all lines with `\n`. 


# Approach —  fs/promises, error codes, atomic writes
 
1. Use `fs/promises` to read and write JSON files asynchronously.
2. In `readJson`, handle only `ENOENT` as a missing file and throw all other errors, including invalid JSON.
3. In `writeJsonAtomic`, create the parent directory if needed, write to a temporary `.tmp` file, then rename it to the original file.
4. Test both functions using temporary files and verify all four required scenarios.


# Approach — Extend the CLI: list Filters, edit, Exit Codes 

1. Reuse `parseArgs`, `formatTable`, and the JSON store from Problems 1–3 instead of rewriting their logic.
2. Use a switch statement in `cli.js` to handle each command.
3. Add status filtering, JSON output, urgent task creation, and task editing.
4. Validate user input and use `process.exitCode` to distinguish success, not found, and bad usage.
5. Keep errors on stderr and task data on stdout.