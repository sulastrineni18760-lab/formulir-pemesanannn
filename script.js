ocument.getElementById('reservationForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah submit default untuk simulasi
    
    // Simulasi validasi sederhana (opsional, karena HTML5 sudah validasi required)
    const pin = document.querySelector('input[name="pin"]').value;
    if (pin.length !== 6 || isNaN(pin)) {
        alert('PIN harus 6 digit angka!');
        return;
    }
    
    // Simulasi pengiriman data (dalam dunia nyata, kirim ke server)
    console.log('Data reservasi dikirim:', new FormData(this));
    
    // Sembunyikan form dan tampilkan pesan sukses
    document.getElementById('reservationForm').style.display = 'none';
    document.getElementById('successMessage').style.display = 'block';
});