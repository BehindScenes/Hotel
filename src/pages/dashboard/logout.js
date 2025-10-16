const logout = () => {
    const logout = document.getElementById('logoutBtn');
    logout.innerHTML = '<i class="bi bi-box-arrow-right"></i> Logging out...'
    setTimeout(() => {
        location.href = '../login/login.html';
    }, 3000);
}