document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("reservationForm");
  const message = document.getElementById("message");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;

    // Display confirmation message
    message.textContent = `✅ Thank you, ${name}! Your table for ${guests} guest(s) on ${date} at ${time} has been reserved. We'll contact you at ${phone} if needed.`;

    // Reset the form
    form.reset();
  });
});
