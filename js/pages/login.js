const container = document.querySelector(".container");
const registerBtn = document.querySelector(".register__btn");
const loginBtn = document.querySelector(".login__btn");
const nome = document.getElementById("nome"); 
const idade = document.getElementById("idade");
const cpf = document.getElementById("cpf"); 
const password = document.getElementById("password"); 
const confirmPassword = document.getElementById("confirmPassword"); 
const email = document.getElementById("email"); 
const form = document.getElementById("formulario"); 
const msgError = document.querySelector(".msgError");

registerBtn?.addEventListener("click", () => container.classList.add("active"));
loginBtn?.addEventListener("click", () => container.classList.remove("active"));

const createDisplayMsgError = (mensagem) => {
    msgError.textContent = mensagem;
    msgError.style.color = "red";
    setTimeout(() => { msgError.textContent = ""; }, 5000);
};

const validarEmail = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

const validarSenhaComplexa = (valor) => {
    const regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+])[A-Za-z\d!@#$%^&*()_+]{10,}$/;
    return regex.test(valor);
};

form.addEventListener("submit", (event) => {
    event.preventDefault(); 

    if (!nome.value || !email.value || !idade.value || !cpf.value || !password.value || !confirmPassword.value) {
        createDisplayMsgError("erro: todos os campos devem ser preenchidos.");
        return;
    }

    const regexNome = /^[a-zA-ZÀ-ÿ\s]+$/;
    if (nome.value.length < 3 || !regexNome.test(nome.value)) {
        createDisplayMsgError("erro: nome invalido (minimo 3 letras).");
        return;
    }

    if (!validarEmail(email.value)) {
        createDisplayMsgError("erro: e-mail com formato invalido.");
        return;
    }
    if (parseInt(idade.value) < 18) {
        createDisplayMsgError("erro: Cadastro permitido apenas para maiores de 18 anos.");
        return;
    }
    if (!validarSenhaComplexa(password.value)) {
        createDisplayMsgError("erro: senha fraca use 10 caracteres, maiuscula, numero e simbolo.");
        return;
    }

    if (password.value !== confirmPassword.value) {
        createDisplayMsgError("erro: as senhas não coincidem.");
        return;
    }

    console.log("sucesso Enviando dados..");
    alert("cadastro realizado com sucesso");
    form.reset(); 
});


idade.addEventListener("input", () => {
    
    e.target.value = e.target.value.replace(/\D/g,"");
});

















