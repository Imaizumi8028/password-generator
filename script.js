const output = document.getElementById("passwordOutput");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");
const fill = document.getElementById("fill");
const strengthText = document.getElementById("strengthText");

const sets = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    number: "0123456789",
    symbol: "!@#$%^&*"
};

lengthSlider.oninput = () => {
    lengthValue.textContent = lengthSlider.value;
};

function generate(){
    let chars = "";

    for(let key in sets){
        if(document.getElementById(key).checked){
            chars += sets[key];
        }
    }

    if(!chars) return;

    let password = "";
    for(let i = 0; i < lengthSlider.value; i++){
        password += chars[Math.floor(Math.random() * chars.length)];
    }

    output.textContent = password;
    strength(password);
}

function strength(password){
    let score = 0;

    if(/[a-z]/.test(password)) score++;
    if(/[A-Z]/.test(password)) score++;
    if(/[0-9]/.test(password)) score++;
    if(/[^A-Za-z0-9]/.test(password)) score++;
    if(password.length >= 12) score++;

    if(score <= 2){
        fill.style.width = "30%";
        fill.style.background = "#ff5f5f";
        strengthText.textContent = "Weak";
    }
    else if(score <= 3){
        fill.style.width = "65%";
        fill.style.background = "#f5c542";
        strengthText.textContent = "Medium";
    }
    else{
        fill.style.width = "100%";
        fill.style.background = "#4cd964";
        strengthText.textContent = "Strong";
    }
}

function copyPassword(){
    if(output.textContent !== "Click Generate"){
        navigator.clipboard.writeText(output.textContent);
    }
}

