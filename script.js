function login() {
    const u = username.value;
    const p = password.value;

    if (u === "eka" && p === "12345") {
        window.location.href = "biodata.html";
    } else {
        error.textContent = "Akses ditolak";
    }
}

function lanjutMateri() {
    localStorage.setItem("nama", "Eka Nurmala");
    localStorage.setItem("prodi", "Sistem Informasi");
    localStorage.setItem("fakultas", "Ilmu Komputer");
    localStorage.setItem("universitas", "Universitas Al Asyariah Mandar");
    window.location.href = "materi.html";
}

window.addEventListener("DOMContentLoaded", () => {
    if (tNama) {
        tNama.textContent = localStorage.getItem("nama");
        tProdi.textContent = localStorage.getItem("prodi");
        tFakultas.textContent = localStorage.getItem("fakultas");
        tUniv.textContent = localStorage.getItem("universitas");
    }
});
