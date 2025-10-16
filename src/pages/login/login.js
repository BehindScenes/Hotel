const login = () => {
    const validUser = 'Admin';
    const validPass = '123456789';
    let user = document.getElementById('username').value;
    let pass = document.getElementById('password').value;
    let alert = document.getElementById('alert');
    alert.innerHTML = '';

    if (user === validUser && pass === validPass) {
        alert.innerHTML = `
            <p class="card-text text-success mb-0">
                <i class="bi bi-check-circle-fill me-2"></i>
                Logged in <strong>successfully</strong>!
            </p>
        `;
        setTimeout(() => {
            location.href = '../dashboard/dashboard.html';
        }, 1000);
    } else {
        alert.innerHTML = `
            <p class="card-text text-danger mb-0">
                <i class="bi bi-exclamation-circle-fill me-2"></i>
                Login <strong>failed</strong>. Please check your username or password.
            </p>
        `;
    }
};

function showPass() {
    let pass = document.getElementById('password');
    let chkBox = document.getElementById('chkBoxShowPassword');
    pass.type = chkBox.checked ? 'text' : 'password';
}

function loginBtn() {
    document.body.addEventListener("keydown", e => {
        if (e.key === 'Enter') {
            login();
        }
    });
}
loginBtn();