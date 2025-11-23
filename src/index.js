import { Home } from "./home.js";
import { About } from "./about.js";
import { Menu } from "./menu.js";
import { Contact } from "./contact.js";

let buttons = document.querySelectorAll("button");
buttons.forEach((button) => button.addEventListener("click", switching));

function switching(event) {
  let container = document.querySelector("#content");
  container.textContent = "";
  if (event.target.id == "home") {
    Home();
  } else if (event.target.id == "menu") {
    Menu();
  } else if (event.target.id == "about") {
    About();
  } else if (event.target.id == "contact") {
    Contact();
  }
}

Home();
