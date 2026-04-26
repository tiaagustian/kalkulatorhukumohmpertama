// =========================
// VALIDASI DROPDOWN
// =========================
function updatePilihan() {
    const tipe1 = document.getElementById("tipe1").value;
    const tipe2 = document.getElementById("tipe2").value;
    const error = document.getElementById("error");

    if (tipe1 === tipe2) {
        error.innerText = "⚠ Tidak boleh memilih jenis yang sama!";
    } else {
        error.innerText = "";
    }
}

document.getElementById("tipe1").addEventListener("change", updatePilihan);
document.getElementById("tipe2").addEventListener("change", updatePilihan);

// =========================
// AMBIL NILAI (SUPPORT KOMA)
// =========================
function ambilNilai(id) {
    let nilai = document.getElementById(id).value;
    nilai = nilai.replace(',', '.');
    return parseFloat(nilai);
}

// =========================
// FORMAT OUTPUT
// =========================
function formatAngka(n) {
    return parseFloat(n.toFixed(2)).toString().replace('.', ',');
}

// =========================
// HIGHLIGHT RUMUS
// =========================
function highlightRumus(tipe) {
    document.getElementById("rumusV").classList.remove("aktif");
    document.getElementById("rumusI").classList.remove("aktif");
    document.getElementById("rumusR").classList.remove("aktif");

    if (tipe === "V") document.getElementById("rumusV").classList.add("aktif");
    if (tipe === "I") document.getElementById("rumusI").classList.add("aktif");
    if (tipe === "R") document.getElementById("rumusR").classList.add("aktif");
}

// =========================
// HITUNG
// =========================
function hitung() {
    const tipe1 = document.getElementById("tipe1").value;
    const tipe2 = document.getElementById("tipe2").value;

    const nilai1 = ambilNilai("nilai1");
    const nilai2 = ambilNilai("nilai2");

    const error = document.getElementById("error");

    if (tipe1 === tipe2) {
        error.innerText = "⚠ Tidak boleh memilih jenis yang sama!";
        return;
    }

    if (isNaN(nilai1) || isNaN(nilai2)) {
        error.innerText = "⚠ Semua nilai harus diisi!";
        return;
    }

    error.innerText = "";

    let V, I, R;

    if (tipe1 === "V") V = nilai1;
    if (tipe1 === "I") I = nilai1;
    if (tipe1 === "R") R = nilai1;

    if (tipe2 === "V") V = nilai2;
    if (tipe2 === "I") I = nilai2;
    if (tipe2 === "R") R = nilai2;

    let hasilUtama = "";
    let rumusText = "";
    let tipeHasil = "";

    // =========================
    // PERHITUNGAN
    // =========================

    if (V !== undefined && R !== undefined) {
        I = V / R;

        hasilUtama = `Arus (I) = ${formatAngka(I)} A`;

        rumusText = `
            I = V ÷ R<br>
            I = ${formatAngka(V)} ÷ ${formatAngka(R)}<br>
            I = ${formatAngka(I)} A
        `;

        tipeHasil = "I";
    }

    else if (I !== undefined && R !== undefined) {
        V = I * R;

        hasilUtama = `Tegangan (V) = ${formatAngka(V)} V`;

        rumusText = `
            V = I × R<br>
            V = ${formatAngka(I)} × ${formatAngka(R)}<br>
            V = ${formatAngka(V)} V
        `;

        tipeHasil = "V";
    }

    else if (V !== undefined && I !== undefined) {
        R = V / I;

        hasilUtama = `Resistansi (R) = ${formatAngka(R)} Ω`;

        rumusText = `
            R = V ÷ I<br>
            R = ${formatAngka(V)} ÷ ${formatAngka(I)}<br>
            R = ${formatAngka(R)} Ω
        `;

        tipeHasil = "R";
    }

    highlightRumus(tipeHasil);

    const finalText = `
        ${hasilUtama}
        <br><br>
        ${rumusText}
        <br><br>
        Hukum Ohm: V = I × R
    `;

    const hasilDiv = document.getElementById("hasil");
    hasilDiv.innerHTML = finalText;

    hasilDiv.classList.remove("show");
    setTimeout(() => hasilDiv.classList.add("show"), 50);

    // =========================
    // RIWAYAT LENGKAP
    // =========================
    const now = new Date();
    const waktu = now.toLocaleString();

    const riwayat = document.getElementById("riwayat");

    const item = `
        <div class="riwayat-item"(this)">
            <small>${waktu}</small><br>
            <b>Input:</b> ${tipe1} = ${formatAngka(nilai1)}, ${tipe2} = ${formatAngka(nilai2)}<br>
            <b>Hasil:</b> ${hasilUtama}
        </div>
    `;

    riwayat.innerHTML = item + riwayat.innerHTML;

    // BATASI MAX 10 RIWAYAT
    let items = riwayat.querySelectorAll(".riwayat-item");
    if (items.length > 10) {
        items[items.length - 1].remove();
    }

    localStorage.setItem("riwayat", riwayat.innerHTML);
}

// =========================
// LOAD RIWAYAT
// =========================
window.onload = function () {
    const data = localStorage.getItem("riwayat");
    if (data) {
        document.getElementById("riwayat").innerHTML = data;
    }
};

// =========================
// HAPUS RIWAYAT
// =========================
function hapusRiwayat() {
    document.getElementById("riwayat").innerHTML = "";
    localStorage.removeItem("riwayat");
}

// =========================
// KLIK RIWAYAT
// =========================
function pakaiRiwayat(el) {
    const teks = el.innerText;

    const angka = teks.match(/[\d,.]+/g);

    if (!angka || angka.length < 2) {
        alert("Data tidak valid!");
        return;
    }

    document.getElementById("nilai1").value = angka[0].replace(',', '.');
    document.getElementById("nilai2").value = angka[1].replace(',', '.');
}

// =========================
// DARK MODE
// =========================
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}