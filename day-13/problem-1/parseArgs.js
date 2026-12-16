 
export function parseArgs(argv, { booleans = [] } = {}) {
  let command = null;
  const args = [];
  const flags = {};

  let i = 0;

  // Get command
  if (argv.length > 0 && !argv[0].startsWith("--")) {
    command = argv[0];
    i = 1;
  }

  // Parse arguments
  while (i < argv.length) {
    const current = argv[i];

    // Stop parsing flags after --
    if (current === "--") {
      args.push(...argv.slice(i + 1));
      break;
    }

    // Handle flags
    if (current.startsWith("--")) {
      const equalIndex = current.indexOf("=");

      // --key=value
      if (equalIndex !== -1) {
        const key = current.slice(2, equalIndex);
        const value = current.slice(equalIndex + 1);

        flags[key] = value;
      }

      // --key
      else {
        const key = current.slice(2);

        if (booleans.includes(key)) {
          flags[key] = true;
        } else {
          const next = argv[i + 1];

          if (next !== undefined && !next.startsWith("--")) {
            flags[key] = next;
            i++;
          } else {
            flags[key] = true;
          }
        }
      }
    }

    // Positional arguments
    else {
      args.push(current);
    }

    i++;
  }

  return {
    command,
    args,
    flags,
  };
}
