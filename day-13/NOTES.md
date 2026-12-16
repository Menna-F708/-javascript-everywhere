# Day 13 — Reflection Notes

### 1. Why is `ENOENT` handled but `SyntaxError` not?

`ENOENT` means the file does not exist. We handle it because the file might not have been created yet, so we can return a default value instead.

`SyntaxError` means the file exists, but its JSON content is invalid. We should not ignore this error because it means something is wrong with the data, and returning an empty array could hide the problem.

### 2. What does `process.argv[0]` contain and why `slice(2)`?

`process.argv` is an array containing the command-line arguments used to run Node.js.

- `process.argv[0]` contains the path to the Node.js executable.
- `process.argv[1]` contains the path to the JavaScript file being executed.
- `process.argv[2]` contains the first argument passed by the user.

We use `slice(2)` to skip the Node.js executable path and the script path, so we can work only with the arguments entered by the user.

### 3. Why is stderr separate from stdout?

`stdout` is used for normal program output, while `stderr` is used for errors and warnings.

Keeping them separate makes it easier to use the program with other commands. For example, when we use `--json`, we can redirect or pipe the output without mixing error messages with the actual data.

### 4. Which problem needed the most rewriting?

Problem 4 needed the most changes because it brought all the previous problems together into one CLI application.

I had to connect the argument parser, table formatter, and JSON store, then add the new commands, validate user input, and handle different exit codes.

It helped me understand how separate modules can work together in a real application.