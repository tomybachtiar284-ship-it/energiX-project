document.addEventListener('DOMContentLoaded', () => {
    // Demo kredensial (jangan pakai di produksi!)
    const NAMA_PENGGUNA_VALID = 'admin';
    const KATA_SANDI_VALID = '12345';

    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginButton = document.getElementById('login-button');
    const togglePassword = document.getElementById('toggle-password');
    const themeToggle = document.getElementById('themeToggle');

    // Toggle password
    togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.innerHTML = type === 'password' 
            ? '<i class="fas fa-eye"></i>' 
            : '<i class="fas fa-eye-slash"></i>';
    });

    // Toggle dark mode
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        themeToggle.textContent = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
    });

    // Fungsi untuk loading tombol
    function setButtonLoading(isLoading) {
        if (isLoading) {
            loginButton.disabled = true;
            loginButton.querySelector('.button-text').style.opacity = '0';
            loginButton.querySelector('.loading-spinner').style.display = 'inline-block';
        } else {
            loginButton.disabled = false;
            loginButton.querySelector('.button-text').style.opacity = '1';
            loginButton.querySelector('.loading-spinner').style.display = 'none';
        }
    }

    // Submit form
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        if (!username || !password) {
            errorMessage.textContent = 'Harap isi semua field.';
            loginForm.classList.add('shake');
            setTimeout(() => loginForm.classList.remove('shake'), 500);
            return;
        }

        setButtonLoading(true);
        errorMessage.textContent = '';

        try {
            await new Promise(resolve => setTimeout(resolve, 700));

            if (username === NAMA_PENGGUNA_VALID && password === KATA_SANDI_VALID) {
                sessionStorage.setItem('statusLogin', 'true');
                window.location.href = 'index.html';
            } else {
                errorMessage.textContent = 'Nama pengguna atau kata sandi salah!';
                loginForm.classList.add('shake');
                setTimeout(() => loginForm.classList.remove('shake'), 500);
            }
        } catch (error) {
            console.error("Terjadi kesalahan:", error);
            errorMessage.textContent = 'Terjadi kesalahan saat login. Silakan coba lagi.';
        } finally {
            setButtonLoading(false);
        }
    });
});
