const { useState } = React;

function Login({ onLogin }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!user.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setError("");
    if (onLogin) {
      onLogin({ user: user.trim(), password });
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit} noValidate>
      <h2>Login</h2>

      <label htmlFor="login-user">Username</label>
      <input
        id="login-user"
        type="text"
        name="user"
        placeholder="Username"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        autoComplete="username"
      />

      <label htmlFor="login-password">Password</label>
      <input
        id="login-password"
        type="password"
        name="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
      />

      {error && <span className="error-message" role="alert">{error}</span>}

      <button type="submit">Login</button>
    </form>
  );
}
