const input = document.querySelector("input");
const campo = document.querySelector(".busca_campo");

input.addEventListener("focus", () => {
    campo.style.boxShadow = "0 1px 6px rgba(255,255,255,0.2)";
});

input.addEventListener("blur", () => {
    campo.style.boxShadow = "none";
});