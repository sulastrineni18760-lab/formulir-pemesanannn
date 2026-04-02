document.getElementById("reservasiForm").addEventListener("submit", function(e) {
    e.preventDefault();
    document.getElementById("pesan").innerText = "Reservasi berhasil dikirim!";
});