import { createClient } from '@supabase/supabase-js';

// ---- Bagian 1: Inisialisasi Supabase Client & Konfigurasi ----
// Ganti URL dan KUNCI dengan milik Anda yang sebenarnya dari file .env
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');
    const emailInput = document.getElementById('email'); // Ganti 'username' menjadi 'email'
    const passwordInput = document.getElementById('password');
    const loginButton = document.getElementById('login-button');
    const togglePassword = document.getElementById('toggle-password');
    const themeToggle = document.getElementById('themeToggle');

    // Cek status login saat halaman dimuat
    supabase.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN') {
            // Jika sudah login, langsung arahkan ke dashboard
            window.location.href = 'index.html';
        }
    });

    // Toggle password
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePassword.innerHTML = type === 'password'
                ? '<i class="fas fa-eye"></i>'
                : '<i class="fas fa-eye-slash"></i>';
        });
    }

    // Toggle dark mode
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            themeToggle.textContent = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
        });
    }

    // Fungsi untuk loading tombol
    function setButtonLoading(isLoading) {
        if (!loginButton) return;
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

    // ---- Submit form dengan Supabase Authentication ----
    if (loginForm) {
        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            if (!email || !password) {
                errorMessage.textContent = 'Harap isi semua field.';
                loginForm.classList.add('shake');
                setTimeout(() => loginForm.classList.remove('shake'), 500);
                return;
            }

            setButtonLoading(true);
            errorMessage.textContent = '';

            try {
                // Panggil fungsi signInWithPassword dari Supabase
                const { data, error } = await supabase.auth.signInWithPassword({
                    email: email,
                    password: password
                });

                if (error) {
                    errorMessage.textContent = 'Email atau kata sandi salah!';
                    loginForm.classList.add('shake');
                    setTimeout(() => loginForm.classList.remove('shake'), 500);
                } else {
                    // Login berhasil, Supabase akan menyimpan sesi
                    // onAuthStateChange di atas akan mengarahkan pengguna
                    sessionStorage.setItem('statusLogin', 'true');
                    window.location.href = 'index.html';
                }
            } catch (error) {
                console.error("Terjadi kesalahan:", error);
                errorMessage.textContent = 'Terjadi kesalahan saat login. Silakan coba lagi.';
            } finally {
                setButtonLoading(false);
            }
        });
    }
});