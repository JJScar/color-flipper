function randomizeColor() {
    return '#'+(Math.random() * 0xFFFFFF << 0).toString(16).padStart(6, '0')
}

const btn = document.getElementById("btn")
const color = document.querySelector(".color")

btn.addEventListener("click", function () {
    let randColor = randomizeColor()
    document.body.style.backgroundColor = randColor
    color.textContent = randColor
})