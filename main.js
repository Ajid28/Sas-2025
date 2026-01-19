// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyBleSI4Embqmz0yRkvAjWNxzQwXc9yyOTg",
  authDomain: "insancemerlang-e8050.firebaseapp.com",
  projectId: "insancemerlang-e8050",
  storageBucket: "insancemerlang-e8050.firebasestorage.app",
  messagingSenderId: "1098824922175",
  appId: "1:1098824922175:web:fd9ac9be68435ebbba748a"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const siswaCollection = collection(db, "Biodata");

// =======================
// MENAMPILKAN DAFTAR
// =======================
export async function tampilkanDaftar() {

  const snapshot = await getDocs(siswaCollection);
  const tabel = document.getElementById('tabelData');
  tabel.innerHTML = "";

  snapshot.forEach(docx => {
    const data = docx.data();
    const id = docx.id;

    const baris = document.createElement("tr");

    // Kolom nama
    const kolomNamaLengkap = document.createElement("td");
    kolomNamaLengkap.textContent = data.nama;

    const kolomJenisKelamin = document.createElement("td");
    kolomJenisKelamin.textContent = data.jenisKelamin;

    const kolomTanggalLahir = document.createElement("td");
    kolomTanggalLahir.textContent = data.tanggalLahir;

    const kolomAgama = document.createElement("td");
    kolomAgama.textContent = data.agama;

    const kolomHobi = document.createElement("td");
    kolomHobi.textContent = data.hobi;

    const kolomCitacita = document.createElement("td");
    kolomCitacita.textContent = data.citacita;

    const kolomNomorTelepon = document.createElement("td");
    kolomNomorTelepon.textContent = data.nomorTelepon;

    const kolomAlamat = document.createElement("td");
    kolomAlamat.textContent = data.alamat;

    // Aksi
    const kolomAksi = document.createElement("td");

    const tombolEdit = document.createElement("a");
    tombolEdit.textContent = "Edit";
    tombolEdit.href = "edit.html?id=" + id;
    tombolEdit.className = "button edit";

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.className = "button delete";
    tombolHapus.onclick = async () => {
      await hapusSiswa(id);
    };

    kolomAksi.appendChild(tombolEdit);
    kolomAksi.appendChild(tombolHapus);

    // Masukkan ke tabel
    baris.appendChild(kolomNamaLengkap);
    baris.appendChild(kolomJenisKelamin);
    baris.appendChild(kolomTanggalLahir);
    baris.appendChild(kolomAgama);
    baris.appendChild(kolomHobi);
    baris.appendChild(kolomCitacita);
    baris.appendChild(kolomNomorTelepon);
    baris.appendChild(kolomAlamat);
    baris.appendChild(kolomAksi);

    tabel.appendChild(baris);
  });
}


// MENAMBAHKAN DATA
export async function tambahDataSiswa() {
const nama = document.getElementById('nama').value;
const jk = document.getElementById('jeniskelamin').value;
const tgl = document.getElementById('tanggallahir').value;
const agama = document.getElementById('agama').value;
const hobi = document.getElementById('hobi').value;
const citacita = document.getElementById('citacita').value;
const notlpn = document.getElementById('notlpn').value;
const alamat = document.getElementById('alamat').value;

console.log(nama, jk, tgl, agama, hobi, citacita, notlpn, alamat);

  await addDoc(siswaCollection, {
  nama: nama,
    jenisKelamin: jk,
    tanggalLahir: tgl,
    agama: agama,
    hobi: hobi,
    citacita: citacita,
    nomorTelepon: notlpn,
    alamat: alamat
  });

  window.location.href = "daftar.html";
}

// HAPUS DATA

export async function hapusSiswa(id) {
  await deleteDoc(doc(db, "Biodata", id));
  await tampilkanDaftar();
}