## Exit Code Rules

| Exit Code | Meaning |
|-----------|---------|
| 0 |         Success |
| 1 |  Task not found |
| 2 |       Bad usage |

## Test Cases

| Command | Expected Exit Code | Actual Exit Code |
|---------|-------------------:|-----------------:|
| list | 0 | Run locally |
| list --status banana | 2 | Run locally |
| edit 999999 --title Test | 1 | Run locally |
| done | 2 | Run locally |
| remove abc | 2 | Run locally |
| No command | 2 | Run locally |
| unknown | 2 | Run locally |

## PowerShell Verification

Run these commands from the day-13 root folder:

```powershell
$tests = @(
    @{ Name = "list"; Args = @("problem-4/cli.js", "list") },
    @{ Name = "invalid status"; Args = @("problem-4/cli.js", "list", "--status", "banana") },
    @{ Name = "unknown task"; Args = @("problem-4/cli.js", "edit", "999999", "--title", "Test") },
    @{ Name = "done without ID"; Args = @("problem-4/cli.js", "done") },
    @{ Name = "remove invalid ID"; Args = @("problem-4/cli.js", "remove", "abc") },
    @{ Name = "no command"; Args = @("problem-4/cli.js") },
    @{ Name = "unknown command"; Args = @("problem-4/cli.js", "unknown") }
)

foreach ($test in $tests) {
    node @($test.Args)
    Write-Host "$($test.Name): Exit Code = $LASTEXITCODE"
}
```

## Conclusion

The CLI uses:
- stdout for successful output.
- stderr for user errors.
- Exit code 0 for success.
- Exit code 1 for missing tasks.
- Exit code 2 for invalid usage.
