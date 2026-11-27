
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    bookingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const formMessage = document.getElementById("formMessage");

        formMessage.textContent = "Thank you, " + name + "! Your enquiry has been received. We look forward to seeing you!";

        bookingForm.reset();
    });
}
