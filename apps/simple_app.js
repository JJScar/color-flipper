const colors = ["red", "blue", "green", "rgb(133,120,200)", "#f1f5f8"]

function randomizeColor() {
    return Math.floor(Math.random() * colors.length)
}

const btn = document.getElementById("btn")
const color = document.querySelector(".color")

btn.addEventListener("click", function () {
    let randomColor = randomizeColor()
    document.body.style.backgroundColor = colors[randomColor]
    color.textContent = colors[randomColor]
})