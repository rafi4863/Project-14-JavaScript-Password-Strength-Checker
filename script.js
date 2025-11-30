

const generatePassword = () => {
    let strengthNum = 12;
    const charSet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`~!@#$%^&*()_-=+[{}";

    let password = "";

    for (let i = 0; i < strengthNum; i++){
        const charIndex = (Math.floor(Math.random() * charSet.length));
        password += charSet[charIndex];
    }

    document.getElementById('password-box').textContent = password;
    checkStrength(password);
};


const checkStrength = (password) => {
    let strength = 0;

    if (password.length >= 8) {
        strength++;
    }
    if (/[A-Z]/.test(password)) {
        strength++;
    }
    if (/[0-9]/.test(password)) {
        strength++;
    }
    if (/[~`!@#$%^&]/.test(password)) {
        strength++;
    }

    const strengthTest = ['Weak', 'Medium', 'Strong', 'Very Strong'] [strength - 1] || 'Weak';
    const strengthResult = document.getElementById('strength-result');
    strengthResult.textContent = ` Strength : ${strengthTest} ` ;


    // 🔥 Dynamic background exactly like your style

    if (strengthTest === 'Weak') {
        strengthResult.style.backgroundColor = "red";
    }

    else if(strengthTest === 'Medium') {
        strengthResult.style.backgroundColor = "orange";
    }

    else if(strengthTest === 'Strong') {
        strengthResult.style.backgroundColor = "blue";
    }

    else if(strengthTest === 'Very Strong') {
        strengthResult.style.backgroundColor = "green";
    }

};



// Copy Button Function
const copyPassword = () => {
    const password = document.getElementById("password-box").textContent;

    // Password খালি থাকলে alert
    if (password.trim() === "") {
        alert("Please generate a password first!");
        return;
    }

    // Clipboard এ কপি করা
    navigator.clipboard.writeText(password);

    // Copy button-এর icon DOM নিলে
    const copyIcon = document.querySelector("#copy-btn i");

    // icon change → Tick icon
    copyIcon.className = "fa-solid fa-check";

    // 2 সেকেন্ড পর আবার copy icon এ ফিরিয়ে দাও
    setTimeout(() => {
        copyIcon.className = "fa-regular fa-copy";
    }, 2000);
};

// Copy button click এ listener attach করা
document.getElementById("copy-btn").addEventListener("click", copyPassword);











