import "./styles.css";
import appendHome from "./pages/home.js";
import appendMenu from "./pages/menu.js"
import appendAboutUs from "./pages/about.js";


const content = document.getElementById("content")
const homeBtn = document.getElementById("home-btn");
const menuBtn =  document.getElementById("menu-btn");
const aboutBtn = document.getElementById("about-btn");

appendHome()

homeBtn.addEventListener("click", () => {
    content.innerHTML = "";
    appendHome();
})

menuBtn.addEventListener("click", () => {
    content.innerHTML = "";
    appendMenu();
})

aboutBtn.addEventListener("click", () => {
    content.innerHTML = "";
    appendAboutUs();
})