const form = document.getElementById("studentForm");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

event.preventDefault();

if (!form.checkValidity()) {
    form.reportValidity();
    return;
}

const studentName = document.getElementById("name").value;

const studentEmail = document.getElementById("email").value;

successMessage.innerHTML = `
    <div style="background:#e5f7eb; padding:20px; border-radius:8px;">
        <h3>Application Submitted Successfully!</h3>
        <p>Thank you, ${studentName}.</p>
        <p>Your application form has been submitted successfully.</p>
        <p>Email: ${studentEmail}</p>
    </div>
`;

successMessage.scrollIntoView({
    behavior: "smooth"
});

});

form.addEventListener("reset", function() {

successMessage.innerHTML = "";

});