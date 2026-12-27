// KGL Bug Hunting Academy
// Browser-only learning platform
// Progress is stored in LocalStorage.

const STORAGE_KEY = "kgl_academy_progress";

const modules = [
  {
    id: "fundamentals",
    title: "Cybersecurity Fundamentals",
    description: "Pelajari dasar keamanan siber, CIA Triad, threat, vulnerability, dan risk.",
    lessons: [
      {
        title: "Apa itu Cybersecurity?",
        content: `
          <h3>Cybersecurity</h3>
          <p>Cybersecurity adalah praktik melindungi sistem, jaringan, aplikasi,
          dan data dari serangan digital.</p>
          <h3>CIA Triad</h3>
          <ul>
            <li><b>Confidentiality:</b> Menjaga kerahasiaan data.</li>
            <li><b>Integrity:</b> Menjaga data agar tidak dimodifikasi tanpa izin.</li>
            <li><b>Availability:</b> Memastikan sistem tersedia ketika dibutuhkan.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "networking",
    title: "Networking Basics",
    description: "Kenali IP, DNS, HTTP, HTTPS, port, dan protokol jaringan.",
    lessons: [
      {
        title: "Dasar Jaringan",
        content: `
          <h3>IP Address</h3>
          <p>IP Address adalah alamat yang digunakan untuk mengidentifikasi
          perangkat dalam jaringan.</p>
          <h3>Port umum</h3>
          <ul>
            <li>80 - HTTP</li>
            <li>443 - HTTPS</li>
            <li>22 - SSH</li>
            <li>53 - DNS</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "linux",
    title: "Linux & Terminal",
    description: "Belajar command line untuk kebutuhan administrasi dan security.",
    lessons: [
      {
        title: "Perintah Linux",
        content: `
          <h3>Command dasar</h3>
          <ul>
            <li><code>pwd</code> - Menampilkan lokasi direktori.</li>
            <li><code>ls</code> - Melihat isi direktori.</li>
            <li><code>cd</code> - Berpindah direktori.</li>
            <li><code>mkdir</code> - Membuat direktori.</li>
            <li><code>cat</code> - Membaca isi file.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "python",
    title: "Python for Security",
    description: "Pelajari Python untuk otomatisasi tugas keamanan.",
    lessons: [
      {
        title: "Python Dasar",
        content: `
          <h3>Variabel</h3>
          <pre>name = "KGL"
print("Hello", name)</pre>
          <h3>Loop</h3>
          <pre>for i in range(5):
    print(i)</pre>
        `
      }
    ]
  },
  {
    id: "web",
    title: "Web Security Fundamentals",
    description: "Kenali cara kerja aplikasi web dan potensi kerentanannya.",
    lessons: [
      {
        title: "HTTP Request",
        content: `
          <h3>HTTP Request</h3>
          <p>Browser mengirim request ke server untuk meminta resource.</p>
          <p>Komponen penting:</p>
          <ul>
            <li>Method</li>
            <li>URL</li>
            <li>Headers</li>
            <li>Body</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "sqli",
    title: "SQL Injection",
    description: "Pahami kesalahan query SQL dan cara mencegah SQL Injection.",
    lessons: [
      {
        title: "Konsep SQL Injection",
        content: `
          <h3>Apa itu SQL Injection?</h3>
          <p>SQL Injection terjadi ketika input pengguna dimasukkan ke query
          SQL secara tidak aman.</p>
          <h3>Pencegahan</h3>
          <ul>
            <li>Gunakan prepared statements.</li>
            <li>Gunakan parameterized queries.</li>
            <li>Batasi hak akses database.</li>
            <li>Jangan menyusun query dengan menggabungkan input mentah.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "xss",
    title: "Cross-Site Scripting (XSS)",
    description: "Pelajari bagaimana input tidak aman dapat memengaruhi halaman web.",
    lessons: [
      {
        title: "Konsep XSS",
        content: `
          <h3>Apa itu XSS?</h3>
          <p>XSS adalah kerentanan yang memungkinkan konten tidak tepercaya
          diproses sebagai HTML atau JavaScript oleh browser.</p>
          <h3>Pencegahan</h3>
          <ul>
            <li>Gunakan output encoding.</li>
            <li>Hindari penggunaan innerHTML untuk input tidak tepercaya.</li>
            <li>Gunakan Content Security Policy.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "idor",
    title: "IDOR & Access Control",
    description: "Pelajari kesalahan kontrol akses pada objek dan resource.",
    lessons: [
      {
        title: "Konsep IDOR",
        content: `
          <h3>Insecure Direct Object Reference</h3>
          <p>IDOR terjadi ketika aplikasi tidak memeriksa apakah pengguna
          berhak mengakses objek yang diminta.</p>
          <h3>Pencegahan</h3>
          <p>Selalu validasi kepemilikan objek di sisi server.</p>
        `
      }
    ]
  },
  {
    id: "auth",
    title: "Authentication & Sessions",
    description: "Pelajari autentikasi, cookie, session, dan keamanan akun.",
    lessons: [
      {
        title: "Session Management",
        content: `
          <h3>Session</h3>
          <p>Session digunakan untuk mempertahankan status login pengguna.</p>
          <h3>Keamanan Cookie</h3>
          <ul>
            <li>HttpOnly</li>
            <li>Secure</li>
            <li>SameSite</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "methodology",
    title: "Bug Hunting Methodology",
    description: "Pelajari alur pengujian keamanan secara sistematis dan legal.",
    lessons: [
      {
        title: "Metodologi Bug Hunting",
        content: `
          <h3>Alur pengujian</h3>
          <ol>
            <li>Tentukan scope dan izin pengujian.</li>
            <li>Lakukan reconnaissance sesuai scope.</li>
            <li>Petakan fitur aplikasi.</li>
            <li>Uji potensi kerentanan secara aman.</li>
            <li>Dokumentasikan bukti.</li>
            <li>Buat laporan yang jelas.</li>
          </ol>
        `
      }
    ]
  }
];

const labs = [
  {
    id: "sqli-lab",
    title: "SQL Injection: Login Logic",
    category: "SQL Injection",
    difficulty: "Beginner",
    scenario: "Sebuah aplikasi demo memiliki login yang memeriksa username dan password. Temukan kelemahan logika autentikasinya.",
    objective: "Masuk ke akun demo menggunakan kelemahan logika query simulasi.",
    hint: [
      "Pikirkan bagaimana aplikasi memeriksa input username.",
      "Perhatikan perbedaan antara input data dan struktur query.",
      "Coba identifikasi kondisi logika yang selalu benar."
    ],
    flag: "KGL{sql_logic_bypass}",
    explanation: "SQL Injection dapat terjadi ketika input pengguna digabungkan langsung ke query. Gunakan prepared statements untuk mencegahnya.",
    type: "text"
  },
  {
    id: "xss-lab",
    title: "XSS: Unsafe Output",
    category: "XSS",
    difficulty: "Beginner",
    scenario: "Aplikasi demo menampilkan komentar pengguna. Periksa apakah input ditampilkan sebagai teks aman atau markup HTML.",
    objective: "Identifikasi input yang diproses sebagai markup HTML dalam simulator.",
    hint: [
      "Perhatikan bagaimana karakter HTML ditampilkan.",
      "Bandingkan teks biasa dengan markup.",
      "Pikirkan fungsi output encoding."
    ],
    flag: "KGL{xss_unsafe_output}",
    explanation: "Output encoding memastikan input tidak tepercaya ditampilkan sebagai teks, bukan diproses sebagai markup atau script.",
    type: "text"
  },
  {
    id: "idor-lab",
    title: "IDOR: Object Ownership",
    category: "Access Control",
    difficulty: "Intermediate",
    scenario: "Kamu memiliki akun demo dengan ID pengguna 1001. Aplikasi menyediakan beberapa dokumen simulasi.",
    objective: "Identifikasi dokumen yang seharusnya tidak dapat diakses akunmu.",
    hint: [
      "Perhatikan ID pemilik dokumen.",
      "Bandingkan pemilik dokumen dengan ID akun.",
      "Akses objek harus diperiksa di sisi server."
    ],
    flag: "KGL{idor_missing_ownership_check}",
    explanation: "IDOR terjadi saat aplikasi hanya mengandalkan ID objek tanpa memeriksa hak akses pengguna.",
    type: "text"
  },
  {
    id: "auth-lab",
    title: "Authentication: Session Handling",
    category: "Authentication",
    difficulty: "Intermediate",
    scenario: "Aplikasi demo menggunakan session untuk mengingat status login.",
    objective: "Temukan konfigurasi keamanan session yang bermasalah dalam simulasi.",
    hint: [
      "Periksa atribut cookie.",
      "Perhatikan HttpOnly dan Secure.",
      "Pikirkan risiko session yang tidak dikelola dengan benar."
    ],
    flag: "KGL{weak_session_configuration}",
    explanation: "Cookie session perlu konfigurasi yang aman. Gunakan HttpOnly, Secure, dan SameSite sesuai kebutuhan.",
    type: "text"
  },
  {
    id: "recon-lab",
    title: "Recon: Scope Validation",
    category: "Reconnaissance",
    difficulty: "Beginner",
    scenario: "Kamu mendapat izin untuk menguji example.test dan subdomain yang secara eksplisit termasuk scope.",
    objective: "Pilih target yang termasuk scope pengujian.",
    hint: [
      "Baca aturan scope dengan teliti.",
      "Domain yang mirip belum tentu termasuk scope.",
      "Jangan menguji aset tanpa izin."
    ],
    flag: "KGL{scope_first}",
    explanation: "Bug hunting harus dimulai dengan validasi scope. Jangan melakukan pengujian terhadap sistem di luar izin.",
    type: "text"
  }
];

function getProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

    return saved && typeof saved === "object"
      ? saved
      : { completedLessons: [], completedLabs: [] };
  } catch {
    return { completedLessons: [], completedLabs: [] };
  }
}

function saveProgress(progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

let progress = getProgress();

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderDashboard() {
  const totalLessons = modules.reduce(
    (sum, module) => sum + module.lessons.length,
    0
  );

  const completed = progress.completedLessons.length;
  const percentage = totalLessons
    ? Math.round((completed / totalLessons) * 100)
    : 0;

  return `
    <section class="dashboard">
      <h1>KGL Bug Hunting Academy</h1>
      <p>Learn. Practice. Hunt Responsibly.</p>

      <div class="progress-card">
        <h3>Your Learning Progress</h3>
        <h2>${percentage}%</h2>
        <progress value="${percentage}" max="100"></progress>
        <p>${completed} / ${totalLessons} lessons completed</p>
      </div>

      <div class="stats">
        <div>
          <h2>${modules.length}</h2>
          <p>Modules</p>
        </div>
        <div>
          <h2>${labs.length}</h2>
          <p>Practice Labs</p>
        </div>
        <div>
          <h2>${progress.completedLabs.length}</h2>
          <p>Labs Completed</p>
        </div>
      </div>
    </section>
  `;
}

function renderModules() {
  return `
    <section>
      <h2>Learning Modules</h2>
      <div class="module-grid">
        ${modules.map(module => {
          const completed = module.lessons.every(lesson =>
            progress.completedLessons.includes(
              `${module.id}:${lesson.title}`
            )
          );

          return `
            <article class="module-card">
              <h3>${escapeHTML(module.title)}</h3>
              <p>${escapeHTML(module.description)}</p>
              <span>${completed ? "Completed" : "Not completed"}</span>
              <button onclick="openModule('${module.id}')">
                Open Module
              </button>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function openModule(moduleId) {
  const module = modules.find(item => item.id === moduleId);

  if (!module) return;

  const content = module.lessons.map((lesson, index) => {
    const lessonKey = `${module.id}:${lesson.title}`;
    const completed = progress.completedLessons.includes(lessonKey);

    return `
      <article class="lesson-card">
        <h3>${index + 1}. ${escapeHTML(lesson.title)}</h3>
        <div>${lesson.content}</div>
        <button onclick="completeLesson('${module.id}', ${index})">
          ${completed ? "Completed ✓" : "Mark as Complete"}
        </button>
      </article>
    `;
  }).join("");

  showPage(`
    <button onclick="navigate('modules')">← Back</button>
    <h2>${escapeHTML(module.title)}</h2>
    ${content}
  `);
}

function completeLesson(moduleId, lessonIndex) {
  const module = modules.find(item => item.id === moduleId);
  if (!module || !module.lessons[lessonIndex]) return;

  const key = `${moduleId}:${module.lessons[lessonIndex].title}`;

  if (!progress.completedLessons.includes(key)) {
    progress.completedLessons.push(key);
    saveProgress(progress);
  }

  openModule(moduleId);
}

function renderLabs() {
  return `
    <section>
      <h2>Practical Labs</h2>
      <p>Practice menggunakan simulator lokal. Tidak ada request ke target eksternal.</p>

      <div class="lab-grid">
        ${labs.map(lab => `
          <article class="lab-card">
            <span>${escapeHTML(lab.difficulty)}</span>
            <h3>${escapeHTML(lab.title)}</h3>
            <p>${escapeHTML(lab.category)}</p>
            <p>${escapeHTML(lab.scenario)}</p>
            <button onclick="openLab('${lab.id}')">
              ${progress.completedLabs.includes(lab.id)
                ? "Review Lab"
                : "Start Lab"}
            </button>
          </article>
        `).join("")}
      </div>
    </section>
  `;
}

function openLab(labId) {
  const lab = labs.find(item => item.id === labId);
  if (!lab) return;

  const hints = lab.hint.map((hint, index) => `
    <button onclick="showHint('${lab.id}', ${index})">
      Show Hint ${index + 1}
    </button>
    <p id="hint-${lab.id}-${index}" hidden>
      ${escapeHTML(hint)}
    </p>
  `).join("");

  showPage(`
    <button onclick="navigate('labs')">← Back to Labs</button>

    <h2>${escapeHTML(lab.title)}</h2>
    <p><b>Difficulty:</b> ${escapeHTML(lab.difficulty)}</p>

    <div class="lab-scenario">
      <h3>Scenario</h3>
      <p>${escapeHTML(lab.scenario)}</p>
      <h3>Objective</h3>
      <p>${escapeHTML(lab.objective)}</p>
    </div>

    <div class="hints">
      <h3>Hints</h3>
      ${hints}
    </div>

    <div class="flag-form">
      <h3>Submit Flag</h3>
      <input
        id="flag-input"
        type="text"
        placeholder="KGL{your_answer}"
        autocomplete="off"
      >
      <button onclick="submitFlag('${lab.id}')">
        Submit
      </button>
      <p id="flag-result"></p>
    </div>
  `);
}

function showHint(labId, index) {
  const element = document.getElementById(
    `hint-${labId}-${index}`
  );

  if (element) {
    element.hidden = false;
  }
}

function submitFlag(labId) {
  const lab = labs.find(item => item.id === labId);
  const input = document.getElementById("flag-input");
  const result = document.getElementById("flag-result");

  if (!lab || !input || !result) return;

  const answer = input.value.trim();

  if (answer === lab.flag) {
    result.innerHTML = `
      <strong>Correct! 🎉</strong>
      <p>${escapeHTML(lab.explanation)}</p>
    `;

    if (!progress.completedLabs.includes(lab.id)) {
      progress.completedLabs.push(lab.id);
      saveProgress(progress);
    }
  } else {
    result.textContent = "Incorrect flag. Try again!";
  }
}

function showPage(content) {
  const app = document.getElementById("app");

  if (app) {
    app.innerHTML = content;
  }
}

function navigate(page) {
  switch (page) {
    case "home":
      showPage(renderDashboard());
      break;

    case "modules":
      showPage(renderModules());
      break;

    case "labs":
      showPage(renderLabs());
      break;

    default:
      showPage("<h2>Page not found</h2>");
  }
}

function initializeApp() {
  const app = document.getElementById("app");

  if (!app) {
    console.error("Element #app tidak ditemukan.");
    return;
  }

  showPage(`
    <nav class="navbar">
      <a href="#" onclick="navigate('home')">Home</a>
      <a href="#" onclick="navigate('modules')">Modules</a>
      <a href="#" onclick="navigate('labs')">Labs</a>
    </nav>

    <main id="page-content"></main>
  `);

  const pageContent = document.querySelector("#page-content");

  window.showPage = function(content) {
    pageContent.innerHTML = content;
  };

  navigate("home");
}

document.addEventListener("DOMContentLoaded", initializeApp);