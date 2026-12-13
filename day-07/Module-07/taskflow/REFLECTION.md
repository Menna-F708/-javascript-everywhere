 1. Why do we keep json-server at 0.17.4?
We keep json-server at version 0.17.4 because the project uses features and commands that work with this version. Newer versions have some changes, so using a newer version might cause compatibility issues or make some commands work differently.
2. What problem does Context solve that outlet context didn't?
Outlet context is useful for sharing data between a parent route and its child routes.

But Context can share data between different components without needing them to be directly connected through the routing structure.

For example, if multiple components need access to the same tasks data, Context allows us to share that data without passing props through many components.
3. Why does useTasksContext throw when there is no provider?
Because useTasksContext should only be used inside a component that is wrapped with TasksProvider.

Throwing an error helps us catch mistakes early. Instead of getting an undefined value and facing unexpected errors later, we get a clear message that the provider is missing.

This makes debugging easier and helps prevent bugs.