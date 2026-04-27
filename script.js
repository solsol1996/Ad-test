const button = document.querySelector("#btn")
const fon = document.querySelector("#fon1")
const cube = document.querySelector("#cube")

button.addEventListener("click", () => {
    const isHidden = window.getComputedStyle(cube).display === "none";
    
    // Переключаем класс 'active' для анимации иконки
    button.classList.toggle("active");

    if (isHidden) {
        cube.style.display = "flex";
        fon.style.display = "block";
        button.querySelector(".btn-text").textContent = "Close";
    } else {
        cube.style.display = "none";
        fon.style.display = "none";
        button.querySelector(".btn-text").textContent = "Menu";
    }
});