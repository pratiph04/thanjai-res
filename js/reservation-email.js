document.getElementById("reservationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const guests = document.getElementById("guests").value;

  emailjs.send("12345_Manickam", "template_7h2j8ud", {
      name: name,
      phone: phone,
      date: date,
      time: time,
      guests: guests
  })
  .then(function() {
      alert("Reservation sent successfully!");
  }, function(error) {
      alert("Failed to send reservation. Please try again.");
      console.error("Error:", error);
  });
});
