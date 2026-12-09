const lessons = [
 {id:1,title:"Pengenalan MySQL",tag:"DASAR",desc:"Mengenal MySQL, database, dan fungsi sistem manajemen basis data.",time:"5 menit",
  intro:"MySQL adalah sistem manajemen basis data relasional (RDBMS) yang menggunakan SQL (Structured Query Language) untuk mengelola data. Data disimpan dalam tabel yang dapat saling berhubungan.",
  sections:[["Apa itu database?","Database adalah kumpulan data yang disusun secara terstruktur agar mudah disimpan, dicari, diubah, dan dikelola. Contohnya database sekolah dapat menyimpan data siswa, guru, kelas, dan nilai."],["Apa itu MySQL?","MySQL merupakan perangkat lunak RDBMS. MySQL banyak digunakan pada aplikasi web karena mendukung penyimpanan data terstruktur dan penggunaan query SQL."],["Istilah penting","Database adalah wadah data. Tabel menyimpan data dalam baris dan kolom. SQL adalah bahasa untuk berkomunikasi dengan database. RDBMS adalah sistem untuk mengelola database relasional."]],
  code:"-- Menampilkan daftar database\nSHOW DATABASES;\n\n-- Membuat database baru\nCREATE DATABASE sekolah;\n\n-- Memilih database yang digunakan\nUSE sekolah;",tip:"MySQL adalah nama sistem pengelola database, sedangkan SQL adalah bahasa yang digunakan untuk memberikan perintah."},
 {id:2,title:"Database, Tabel, Record, dan Field",tag:"KONSEP",desc:"Memahami struktur penyimpanan data dalam database relasional.",time:"6 menit",
  intro:"Database terdiri dari satu atau lebih tabel. Setiap tabel memiliki kolom dan baris untuk menyimpan informasi dengan bentuk yang teratur.",
  sections:[["Database","Wadah utama untuk mengelompokkan tabel yang saling berkaitan. Contoh: database sekolah."],["Tabel","Tempat menyimpan data sejenis dalam bentuk baris dan kolom. Contoh: tabel siswa."],["Field dan record","Field adalah kolom atau atribut, misalnya id_siswa, nama, dan kelas. Record adalah satu baris data yang berisi nilai dari setiap field."]],
  code:"CREATE TABLE siswa (\n  id_siswa INT,\n  nama VARCHAR(100),\n  kelas VARCHAR(20)\n);\n\n-- Melihat struktur tabel\nDESCRIBE siswa;",tip:"Bayangkan tabel seperti spreadsheet: nama kolom adalah field, sedangkan satu baris lengkap adalah record."},
 {id:3,title:"Tipe Data MySQL",tag:"DASAR",desc:"Memilih tipe data yang tepat untuk setiap kolom tabel.",time:"7 menit",
  intro:"Tipe data menentukan jenis nilai yang dapat disimpan pada sebuah kolom. Pemilihan tipe data yang sesuai membantu menjaga konsistensi data.",
  sections:[["Tipe angka","INT digunakan untuk bilangan bulat. DECIMAL(p,s) digunakan untuk angka desimal yang membutuhkan ketelitian, misalnya nilai uang. FLOAT menyimpan angka pecahan dengan pendekatan floating-point."],["Tipe teks","CHAR memiliki panjang tetap, sedangkan VARCHAR memiliki panjang yang dapat bervariasi hingga batas tertentu. TEXT digunakan untuk teks yang lebih panjang."],["Tipe tanggal dan waktu","DATE menyimpan tanggal, TIME menyimpan waktu, dan DATETIME menyimpan tanggal beserta waktu."]],
  code:"CREATE TABLE produk (\n  id INT,\n  nama VARCHAR(100),\n  stok INT,\n  harga DECIMAL(10,2),\n  tanggal_masuk DATE\n);",tip:"Gunakan VARCHAR untuk nama yang panjangnya bervariasi dan DATE untuk menyimpan tanggal, bukan teks biasa."},
 {id:4,title:"DDL, DML, dan DQL",tag:"SQL",desc:"Mengenal kelompok perintah SQL berdasarkan kegunaannya.",time:"6 menit",
  intro:"Perintah SQL dapat dikelompokkan berdasarkan fungsi. Pengelompokan ini membantu kita memahami tujuan suatu query.",
  sections:[["DDL — Data Definition Language","Digunakan untuk mendefinisikan atau mengubah struktur database. Contoh: CREATE, ALTER, dan DROP."],["DML — Data Manipulation Language","Digunakan untuk menambah, mengubah, dan menghapus isi tabel. Contoh: INSERT, UPDATE, dan DELETE."],["DQL — Data Query Language","Digunakan untuk mengambil atau membaca data. Perintah utamanya adalah SELECT. Catatan: pengelompokan perintah SQL dapat sedikit berbeda antarreferensi pembelajaran."]],
  code:"-- DDL: membuat tabel\nCREATE TABLE kelas (id INT, nama VARCHAR(50));\n\n-- DML: menambahkan data\nINSERT INTO kelas VALUES (1, 'XI RPL');\n\n-- DQL: membaca data\nSELECT * FROM kelas;",tip:"Ingat singkat: DDL mengatur struktur, DML mengelola isi data, dan DQL mengambil data."},
 {id:5,title:"CREATE dan DROP",tag:"DDL",desc:"Membuat dan menghapus database maupun tabel.",time:"5 menit",
  intro:"CREATE digunakan untuk membuat objek database seperti database dan tabel. DROP digunakan untuk menghapus objek tersebut.",
  sections:[["CREATE DATABASE","Membuat database baru. Nama database sebaiknya jelas dan menggambarkan data yang disimpan."],["CREATE TABLE","Membuat tabel beserta nama kolom dan tipe datanya."],["DROP","Menghapus database atau tabel secara permanen. Gunakan dengan hati-hati karena struktur dan data di dalam objek tersebut ikut terhapus."]],
  code:"CREATE DATABASE perpustakaan;\nUSE perpustakaan;\n\nCREATE TABLE buku (\n  id_buku INT,\n  judul VARCHAR(150),\n  penulis VARCHAR(100)\n);\n\n-- Menghapus tabel\nDROP TABLE buku;",tip:"DROP berbeda dengan DELETE. DROP menghapus objek tabel, sedangkan DELETE menghapus baris data di dalam tabel."},
 {id:6,title:"INSERT dan UPDATE",tag:"DML",desc:"Menambahkan record baru dan memperbarui data yang sudah ada.",time:"7 menit",
  intro:"INSERT digunakan untuk memasukkan record baru ke dalam tabel. UPDATE digunakan untuk mengubah nilai pada record yang sudah tersimpan.",
  sections:[["INSERT INTO","Sebutkan tabel, kolom tujuan, lalu nilai yang akan dimasukkan. Urutan nilai harus sesuai dengan urutan kolom."],["UPDATE","Gunakan SET untuk menentukan nilai baru dan WHERE untuk memilih record yang akan diubah."],["Perhatikan WHERE","UPDATE tanpa WHERE dapat mengubah nilai pada seluruh baris tabel. Periksa kondisi sebelum menjalankan perintah."]],
  code:"-- Menambah satu data\nINSERT INTO siswa (id, nama, kelas)\nVALUES (1, 'Andi', 'XI RPL');\n\n-- Mengubah kelas siswa dengan id 1\nUPDATE siswa\nSET kelas = 'XII RPL'\nWHERE id = 1;",tip:"Biasakan menulis WHERE pada UPDATE agar perubahan hanya mengenai baris yang dimaksud."},
 {id:7,title:"DELETE dan SELECT",tag:"DML / DQL",desc:"Menghapus record tertentu dan mengambil data dari tabel.",time:"8 menit",
  intro:"SELECT merupakan perintah yang paling sering digunakan untuk membaca data. DELETE digunakan untuk menghapus record dari tabel.",
  sections:[["SELECT","SELECT * mengambil semua kolom. Untuk hasil yang lebih terarah, tuliskan nama kolom yang diperlukan."],["WHERE dan ORDER BY","WHERE menyaring baris berdasarkan kondisi. ORDER BY mengurutkan hasil berdasarkan kolom tertentu, secara ASC (naik) atau DESC (turun)."],["DELETE","DELETE FROM menghapus baris yang memenuhi kondisi. Tanpa WHERE, seluruh record dalam tabel dapat terhapus."]],
  code:"-- Mengambil semua kolom\nSELECT * FROM siswa;\n\n-- Mengambil kolom tertentu\nSELECT nama, kelas FROM siswa;\n\n-- Menyaring dan mengurutkan data\nSELECT * FROM siswa\nWHERE kelas = 'XI RPL'\nORDER BY nama ASC;\n\n-- Menghapus record tertentu\nDELETE FROM siswa WHERE id = 1;",tip:"SELECT tidak mengubah data. DELETE menghapus record. Selalu periksa kondisi WHERE sebelum menghapus."},
 {id:8,title:"Primary Key dan Foreign Key",tag:"RELASI",desc:"Mengenal kunci utama dan kunci penghubung antartabel.",time:"7 menit",
  intro:"Key atau kunci membantu mengidentifikasi record dan menghubungkan data antartabel. Dua konsep penting adalah Primary Key dan Foreign Key.",
  sections:[["Primary Key","Kolom atau gabungan kolom yang nilainya unik untuk mengidentifikasi setiap record. Nilainya tidak boleh NULL."],["Foreign Key","Kolom yang merujuk pada key di tabel lain. Foreign Key membantu menjaga hubungan dan integritas data."],["Contoh hubungan","Tabel kelas memiliki id_kelas sebagai Primary Key. Tabel siswa dapat memiliki id_kelas sebagai Foreign Key untuk menunjukkan kelas siswa."]],
  code:"CREATE TABLE kelas (\n  id_kelas INT PRIMARY KEY,\n  nama_kelas VARCHAR(30)\n);\n\nCREATE TABLE siswa (\n  id_siswa INT PRIMARY KEY,\n  nama VARCHAR(100),\n  id_kelas INT,\n  FOREIGN KEY (id_kelas) REFERENCES kelas(id_kelas)\n);",tip:"Primary Key mengidentifikasi baris pada tabelnya sendiri. Foreign Key mengacu pada key di tabel lain."},
 {id:9,title:"Relasi Antar Tabel",tag:"RELASI",desc:"Memahami hubungan one-to-one, one-to-many, dan many-to-many.",time:"8 menit",
  intro:"Relasi menghubungkan data dari beberapa tabel. Dengan relasi, data dapat disusun agar tidak perlu mengulang informasi yang sama secara berlebihan.",
  sections:[["One-to-One (1:1)","Satu record pada tabel A berhubungan dengan paling banyak satu record pada tabel B, dan sebaliknya."],["One-to-Many (1:N)","Satu record pada tabel A dapat berhubungan dengan banyak record pada tabel B. Contoh: satu kelas memiliki banyak siswa."],["Many-to-Many (M:N)","Banyak record pada tabel A dapat berhubungan dengan banyak record pada tabel B. Biasanya dibuat tabel penghubung. Contoh: siswa mengikuti banyak ekstrakurikuler."]],
  code:"-- Contoh relasi kelas ke siswa (1:N)\nSELECT siswa.nama, kelas.nama_kelas\nFROM siswa\nJOIN kelas\n  ON siswa.id_kelas = kelas.id_kelas;",tip:"Relasi many-to-many biasanya memerlukan tabel perantara yang menyimpan Foreign Key dari kedua tabel."},
 {id:10,title:"JOIN dan Fungsi Agregat",tag:"LANJUTAN",desc:"Menggabungkan data tabel dan menghitung ringkasan data.",time:"9 menit",
  intro:"JOIN menggabungkan baris dari dua atau lebih tabel berdasarkan kondisi yang berhubungan. Fungsi agregat menghasilkan ringkasan dari sekumpulan nilai.",
  sections:[["INNER JOIN","Menghasilkan baris yang memiliki pasangan sesuai kondisi JOIN pada kedua tabel."],["LEFT JOIN","Menghasilkan semua baris dari tabel kiri dan pasangan yang cocok dari tabel kanan. Jika tidak ada pasangan, kolom kanan bernilai NULL."],["Fungsi agregat","COUNT() menghitung baris, SUM() menjumlahkan nilai, AVG() menghitung rata-rata, MIN() mencari nilai terkecil, dan MAX() mencari nilai terbesar."]],
  code:"-- Menggabungkan siswa dan kelas\nSELECT siswa.nama, kelas.nama_kelas\nFROM siswa\nINNER JOIN kelas\nON siswa.id_kelas = kelas.id_kelas;\n\n-- Menghitung jumlah siswa\nSELECT COUNT(*) AS jumlah_siswa\nFROM siswa;",tip:"Gunakan JOIN saat informasi yang dibutuhkan berada di tabel berbeda. Pastikan kondisi ON menghubungkan kolom yang tepat."}
];

const quizQuestions=[
 {q:"Apa fungsi utama MySQL?",a:["Mendesain tampilan website","Mengelola database relasional","Mengedit gambar","Membuat sistem operasi"],correct:1,why:"MySQL adalah RDBMS yang digunakan untuk menyimpan dan mengelola data."},
 {q:"Apa yang dimaksud dengan record?",a:["Nama database","Sebuah kolom","Satu baris data dalam tabel","Tipe data angka"],correct:2,why:"Record merupakan satu baris data yang berisi nilai dari field-field."},
 {q:"Perintah untuk mengambil data dari tabel adalah...",a:["SELECT","UPDATE","DROP","INSERT"],correct:0,why:"SELECT digunakan untuk membaca atau mengambil data."},
 {q:"Apa fungsi Primary Key?",a:["Mengurutkan tabel","Mengidentifikasi record secara unik","Menghapus database","Mengubah tipe data"],correct:1,why:"Primary Key menjadi identitas unik setiap record dalam tabel."},
 {q:"Perintah untuk menambahkan data baru adalah...",a:["DELETE","ALTER","INSERT INTO","SELECT"],correct:2,why:"INSERT INTO menambahkan record baru ke dalam tabel."}
];

const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
let completed=JSON.parse(localStorage.getItem("mysqlLearningDone")||"[]");
let currentQuiz=0,quizScore=0,answered=false;
function updateProgress(){
 const pct=Math.round(completed.length/lessons.length*100);
 $("#sideProgress").textContent=pct+"%";$("#sideProgressBar").style.width=pct+"%";
 $("#sideProgressText").textContent=`${completed.length} dari ${lessons.length} materi selesai`;
 $("#homeDone").innerHTML=`${completed.length} <span>topik</span>`;
}
function courseCard(item){return `<article class="course-card" data-lesson="${item.id}" tabindex="0" role="button" aria-label="Buka materi ${item.title}">
 <div class="course-top"><span class="course-number">${String(item.id).padStart(2,"0")}</span><span class="course-tag">${completed.includes(item.id)?"SELESAI":item.tag}</span></div>
 <h3>${item.title}</h3><p>${item.desc}</p><div class="course-bottom"><span>◷ ${item.time}</span><b>${completed.includes(item.id)?"✓ Selesai":"Pelajari →"}</b></div></article>`}
function renderCards(){
 $("#featuredGrid").innerHTML=lessons.slice(0,3).map(courseCard).join("");
 $("#allMaterials").innerHTML=lessons.map(courseCard).join("");
 $("#resultCount").textContent=lessons.length+" materi";
 $$(".course-card").forEach(card=>{const open=()=>showLesson(Number(card.dataset.lesson));card.addEventListener("click",open);card.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}})});
 $("#topicNav").innerHTML=lessons.map(l=>`<button class="topic-link" data-lesson="${l.id}"><span>${String(l.id).padStart(2,"0")}</span>${l.title}</button>`).join("");
 $$(".topic-link").forEach(b=>b.addEventListener("click",()=>showLesson(Number(b.dataset.lesson))));
 updateProgress();
}
function goPage(name){
 $$(".page").forEach(p=>p.classList.remove("active"));$("#page-"+name).classList.add("active");
 $$(".nav-link").forEach(n=>n.classList.toggle("active",n.dataset.page===name));
 const labels={beranda:"Beranda",materi:"Semua Materi",playground:"SQL Playground",kuis:"Kuis"};
 $("#crumb").textContent=labels[name]||"Materi";
 $("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});
}
function showLesson(id){
 const l=lessons.find(x=>x.id===id);if(!l)return;
 goPage("detail");$("#crumb").textContent=l.title;
 $("#detailContent").innerHTML=`<div class="detail-header"><span class="course-number">${String(l.id).padStart(2,"0")}</span><span class="course-tag">${l.tag}</span><h1>${l.title}</h1><p>${l.intro}</p></div>
 <div class="detail-body"><article class="lesson-content"><h2>Materi pembelajaran</h2>
 ${l.sections.map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join("")}
 <h3>Contoh kode SQL</h3><p>Berikut contoh perintah yang berkaitan dengan materi ini:</p>
 <div class="code-block"><div class="code-head"><span>MYSQL QUERY</span><button class="copy-code" id="copyLessonCode">Salin kode</button></div><pre id="lessonCode"></pre></div>
 <h3>Ringkasan</h3><p>${l.tip}</p></article>
 <aside class="lesson-aside"><h3>Informasi materi</h3><p><b>Topik:</b> ${l.tag}</p><p><b>Estimasi belajar:</b> ${l.time}</p><p><b>Urutan:</b> Materi ${l.id} dari 10</p><div class="tip-box">TIPS BELAJAR<br>${l.tip}</div><button class="btn btn-primary" id="completeLesson">${completed.includes(id)?"✓ Sudah selesai":"Tandai selesai ✓"}</button></aside></div>`;
 $("#lessonCode").textContent=l.code;
 $("#copyLessonCode").onclick=()=>copyText(l.code);
 $("#completeLesson").onclick=()=>{if(!completed.includes(id)){completed.push(id);localStorage.setItem("mysqlLearningDone",JSON.stringify(completed));renderCards();}$("#completeLesson").textContent="✓ Sudah selesai";toast("Materi ditandai selesai");};
 $("#backToMaterials").onclick=()=>goPage("materi");
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2100)}
async function copyText(text){try{await navigator.clipboard.writeText(text);toast("Kode berhasil disalin")}catch(e){toast("Tidak dapat menyalin otomatis di browser ini")}}
function filterMaterials(value){
 const q=value.toLowerCase().trim();let shown=0;
 $$("#allMaterials .course-card").forEach((card,i)=>{const l=lessons[i],match=(l.title+" "+l.desc+" "+l.tag).toLowerCase().includes(q);card.style.display=match?"flex":"none";if(match)shown++});
 $("#resultCount").textContent=shown+" materi";
}
function renderQuiz(){
 const q=quizQuestions[currentQuiz];answered=false;
 $("#quizCount").textContent=`PERTANYAAN ${currentQuiz+1} / ${quizQuestions.length}`;
 $("#quizProgress").style.width=(currentQuiz/quizQuestions.length*100)+"%";
 $("#quizBody").innerHTML=`<h2 class="quiz-question">${q.q}</h2><div class="answer-list">${q.a.map((a,i)=>`<button class="answer-option" data-answer="${i}"><b>${String.fromCharCode(65+i)}.</b> &nbsp;${a}</button>`).join("")}</div><div class="quiz-feedback" id="quizFeedback">Pilih satu jawaban yang paling tepat.</div><div class="quiz-actions"><button class="btn btn-primary" id="nextQuestion" disabled>${currentQuiz===quizQuestions.length-1?"Lihat hasil":"Pertanyaan berikutnya →"}</button></div>`;
 $$(".answer-option").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const selected=Number(b.dataset.answer);if(selected===q.correct)quizScore++;$$(".answer-option").forEach((o,i)=>{o.disabled=true;if(i===q.correct)o.classList.add("correct");else if(i===selected)o.classList.add("wrong")});$("#quizFeedback").textContent=(selected===q.correct?"Benar! ":"Belum tepat. ")+q.why;$("#nextQuestion").disabled=false;$("#quizProgress").style.width=((currentQuiz+1)/quizQuestions.length*100)+"%"});
 $("#nextQuestion").onclick=()=>{currentQuiz++;if(currentQuiz<quizQuestions.length)renderQuiz();else showQuizResult()};
}
function showQuizResult(){
 $("#quizCount").textContent="SELESAI";$("#quizProgress").style.width="100%";
 $("#quizBody").innerHTML=`<div style="text-align:center;padding:25px 5px"><div style="font-size:40px;color:#75a0ff">✦</div><h2 class="quiz-question">Kuis selesai!</h2><p style="color:#94a4bd;font-size:12px">Skor kamu</p><div style="font:700 42px 'Space Grotesk';color:#82a7ff">${quizScore*20}<span style="font-size:17px">/100</span></div><p style="color:#9aabc5;font-size:11px">${quizScore} dari ${quizQuestions.length} jawaban benar.</p><button class="btn btn-primary" id="retryQuiz">Ulangi kuis ↻</button></div>`;
 $("#retryQuiz").onclick=()=>{currentQuiz=0;quizScore=0;renderQuiz()};
}
function simulateQuery(query){
 const q=query.toLowerCase().replace(/\s+/g," ").trim();
 if(!q)return {message:"Masukkan query SQL terlebih dahulu."};
 if(!/^(select|show|describe|desc|insert|update|delete|create|alter|drop)\b/i.test(q))return {message:"Query belum dikenali. Coba perintah SELECT, INSERT, UPDATE, DELETE, CREATE, atau SHOW."};
 if(q.startsWith("select")||q.startsWith("show")||q.startsWith("describe")||q.startsWith("desc")){
  let rows=[["1","Andi","XI RPL"],["2","Bunga","XI RPL"],["3","Citra","XI RPL"],["4","Dimas","XI RPL"]];
  let headers=["id","nama","kelas"];
  if(q.includes("count(")){headers=["jumlah_siswa"];rows=[["4"]]}
  else if(q.includes("nama")&&!q.includes("*")){headers=["nama","kelas"];rows=rows.map(r=>[r[1],r[2]])}
  if(q.includes("where")&&q.includes("xii"))rows=[];
  return {headers,rows,message:`Simulasi berhasil • ${rows.length} baris contoh`};
 }
 return {message:"Struktur query dikenali. Perintah ini hanya disimulasikan; tidak ada database sungguhan yang diubah."};
}
function runQuery(){
 const result=simulateQuery($("#sqlInput").value);$("#queryStatus").textContent=result.headers?"SUCCESS":"SIMULATED";
 if(result.headers){$("#queryResult").innerHTML=`<p style="font-size:9px;color:#7fd7b8;margin:0 0 10px">${result.message}</p><table class="result-table"><thead><tr>${result.headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${result.rows.length?result.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join(""):`<tr><td colspan="${result.headers.length}">Tidak ada data yang cocok.</td></tr>`}</tbody></table>`}
 else $("#queryResult").innerHTML=`<div class="empty-result"><span>✓</span><b>${result.message}</b><small>Contoh ini tidak terhubung ke server MySQL.</small></div>`;
}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>goPage(b.dataset.page)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>goPage(b.dataset.goto)));
$("#startLearning").onclick=()=>showLesson(1);
$("#mobileMenu").onclick=()=>$("#sidebar").classList.toggle("open");
$("#themeToggle").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("mysqlLearningTheme",document.body.classList.contains("light")?"light":"dark")};
if(localStorage.getItem("mysqlLearningTheme")==="light")document.body.classList.add("light");
$("#materialSearch").addEventListener("input",e=>filterMaterials(e.target.value));
$("#globalSearch").addEventListener("input",e=>{if(e.target.value.trim()){goPage("materi");$("#materialSearch").value=e.target.value;filterMaterials(e.target.value)}});
document.addEventListener("keydown",e=>{if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#globalSearch").focus()}if(e.key==="Escape")$("#sidebar").classList.remove("open")});
$("#runQuery").onclick=runQuery;$("#copyQuery").onclick=()=>copyText($("#sqlInput").value);
$$(".snippet").forEach(b=>b.onclick=()=>{$("#sqlInput").value=b.dataset.query;runQuery()});
$("#sqlInput").addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key==="Enter")runQuery()});
renderCards();renderQuiz();
