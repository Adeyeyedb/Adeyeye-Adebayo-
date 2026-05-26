function goToSignIn() {

    const email = document.getElementById("email").value;

    if (email.trim() === "") {
        alert("Please enter your email address.");
        return;
    }

    localStorage.setItem("userEmail", email);

    window.location.href = "signin.html";
}