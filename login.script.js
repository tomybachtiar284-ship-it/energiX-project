<<<<<<< HEAD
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
// Mengimpor createClient dari Supabase
import { createClient } from '@supabase/supabase-js';

// ---- Bagian 1: Inisialisasi Supabase Client ----
// Ganti URL dan KUNCI dengan milik Anda
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ---- Bagian 2: Fungsi untuk Mengambil dan Menampilkan Data ----
async function getUsersAndDisplay() {
  const { data: users, error } = await supabase
    .from('users')
    .select('*');

  if (error) {
    console.error('Error saat mengambil data:', error);
    document.getElementById('user-list').innerHTML = `<p>Error: Gagal memuat data pengguna.</p>`;
    return;
  }

  const userListDiv = document.getElementById('user-list');

  // Jika data berhasil diambil, buat tabel
  let htmlContent = `
    <table class="monitoring-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nama</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
  `;

  users.forEach(user => {
    htmlContent += `
      <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
      </tr>
    `;
  });

  htmlContent += `
      </tbody>
    </table>
  `;
  
  userListDiv.innerHTML = htmlContent;
}

// ---- Bagian 3: Logika Navigasi untuk Tampilkan Konten ----
// Dapatkan semua tautan menu di sidebar
const navLinks = document.querySelectorAll('aside.sidebar nav.menu a');
// Dapatkan semua konten utama
const contentDivs = document.querySelectorAll('main.main-content > div:not(.content-header)');

navLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    // Hapus class 'active' dari semua tautan dan tambahkan ke tautan yang diklik
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');

    // Sembunyikan semua konten
    contentDivs.forEach(div => div.style.display = 'none');

    // Tampilkan konten yang sesuai
    const page = link.dataset.page;
    if (page === 'HUMAN RESOURCE PERFORMANCE') {
      document.getElementById('hr-content').style.display = 'block';
      // Panggil fungsi untuk mengambil dan menampilkan data Supabase
      getUsersAndDisplay();
    } 
    // Anda bisa menambahkan logika untuk halaman lain di sini (misalnya 'WAREHOUSE', 'DASHBOARD', dll)
    // else if (page === 'WAREHOUSE & INVENTORY') {
    //   document.getElementById('warehouse-content').style.display = 'block';
    // }
    // ... dan seterusnya
  });
  // --- File: script.js atau login.script.js ---

// Asumsi Anda sudah menginisialisasi Supabase Client di sini
// ...
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseKey = 'YOUR_SUPABASE_ANON_KEY';
const supabase = createClient(supabaseUrl, supabaseKey);

// Dapatkan elemen formulir dan pesan
const signupForm = document.getElementById('signup-form');
const signupMessage = document.getElementById('signup-message');

// Tambahkan event listener untuk saat formulir dikirim
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Mencegah form refresh halaman

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                role: 'user' // Secara default, peran pengguna adalah 'user'
            }
        }
    });

    if (error) {
        signupMessage.textContent = `Pendaftaran gagal: ${error.message}`;
        signupMessage.style.color = 'red';
    } else {
        signupMessage.textContent = 'Pendaftaran berhasil! Silakan periksa email Anda untuk verifikasi.';
        signupMessage.style.color = 'green';
        // Opsional: reset formulir setelah pendaftaran
        signupForm.reset(); 
    }
});
});
=======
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
>>>>>>> 2fe001d00a52bb22fb6e9f2d3e9559d8ab57be64
