document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    const errorMsg = document.getElementById('errorMessage');

    // Verificação simples (conforme solicitado)
    if (user === "admin" && pass === "1234") {
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'menu.html';
    } else {
        errorMsg.classList.remove('d-none');
    }
});
