
const button =  document.querySelector("#btn-color")

button.addEventListener("click", () => {

    const cor = Math.floor(Math.random() * 16777215).toString(16)

    document.body.style.backgroundColor = "#" + cor
})