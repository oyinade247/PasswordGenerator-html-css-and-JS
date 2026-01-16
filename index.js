const button = document.querySelector(".btn")
const inputEl = document.getElementById("input")
const iconEl = document.querySelector(".fa-copy")
const alertCont = document.getElementById("alert-container")

button.addEventListener("click" , ()=>{
    createPassword()
})

iconEl.addEventListener("click", () => {
    if (!inputEl.value) return;

    copiedPassword();

    alertCont.classList.add("show");

    setTimeout(() => {
        alertCont.classList.remove("show");
    }, 3000);
});




function createPassword(){
    const char = "012345667890abcdefghijklmnopqrstuvwxyz!#@$%^&*()_+?.,{}ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    const passWord = 10;
    let generatedPassword = "";

    for(let index = 0; index < passWord; index++){
        const randomChar = Math.floor(Math.random() * char.length)
        generatedPassword += char.substring(randomChar, randomChar +1);
        

    }
    inputEl.value = generatedPassword;
    alertCont.innerText = generatedPassword + "Password copied"


}

function copiedPassword(){
    inputEl.select()
    inputEl.setSelectionRange(0, 9999)
    navigator.clipboard.writeText(inputEl.value)
    
}