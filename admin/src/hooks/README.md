# Authentication Hooks

`useAuth.js` exports React Query mutation hooks for administrator authentication.

## `useLogin()`

Calls `loginUser` with an object containing `email` and `password`. On success,
it shows a success toast and navigates to `/admin/movies/new`. On failure, it
shows an error toast using the server message when available.

```jsx
const { mutate: login, isPending } = useLogin();

login({ email, password });
```

## `useLogout()`

Calls `logoutUser` without arguments. On success, it shows a success toast and
navigates to `/`. On failure, it shows an error toast using the server message
when available.

```jsx
const { mutate: logout, isPending } = useLogout();

logout();
```

Both hooks return the standard mutation result from TanStack React Query,
including `mutate`, `isPending`, and mutation error state.
