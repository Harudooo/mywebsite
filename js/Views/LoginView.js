function LoginView() {
    return `
        <div class="auth-container">
            <h2>Login</h2>
            <form id="loginForm" onsubmit="event.preventDefault(); validateLogin();">
                <input type="text" id="username" placeholder="Username" required>
                <input type="password" id="password" placeholder="Password" required>
                <button type="submit">Login</button>
            </form>
            <p>Don't have an account? <a href="#" onclick="navigate('register')">Register here</a></p>
        </div>
    `;
}