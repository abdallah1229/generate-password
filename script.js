const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";

function generatePassword(length = 12) {
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        //we use math random to genrate a random number and the length of that is characters length
        password += characters[randomIndex];
    }
    return password;
}

const passwordInput = document.getElementById("password");
passwordInput.value = generatePassword(); // use .value instead of .textContent

const copyIcon = document.getElementById("copy-icon");
copyIcon.addEventListener("click", () => {
    passwordInput.select();
    passwordInput.setSelectionRange(0, 99999); // For mobile devices
    document.execCommand("copy");

    // Optional feedback
    copyIcon.style.color = "green";
    setTimeout(() => {
        copyIcon.style.color = "";
    }, 1000);
});
