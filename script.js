document.getElementById("contact-form").addEventListener("submit", function(e) {
  e.preventDefault(); // biar gak reload halaman
  alert("✅ Pesan Anda telah terkirim!");
  this.reset(); // reset form setelah submit
});
