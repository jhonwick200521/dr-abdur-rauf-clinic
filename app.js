document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const type = document.getElementById("type").value;
  const message = document.getElementById("message").value.trim();

  const whatsappMessage =
`*Appointment Request*
    
Name: ${name}
Phone: ${phone}
Preferred Date: ${date}
Visit Type: ${type}
Message: ${message || "No additional message"}

I would like to request an appointment at Dr. Abdur Rauf Qureshi Memorial Clinic.`;

  const url =
    "https://wa.me/919760136616?text=" +
    encodeURIComponent(whatsappMessage);

  window.open(url, "_blank");
});
