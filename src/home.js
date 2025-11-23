export function Home() {
  let paragraphText =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. At temporibus repellendus reprehenderit sunt, maxime sint sapiente porro debitis, tempora iusto excepturi eos corporis facilis magnam vel? Id enim maxime porro. Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto reiciendis non dicta quisquam eius nostrum. Vero accusamus ducimus dolorem consequuntur natus quisquam sunt vel debitis non. Ut saepe reprehenderit a.";

  let container = document.querySelector("#content");
  let div = document.createElement("div");
  let headline = document.createElement("h1");
  let paragraphOne = document.createElement("p");
  let paragraphTwo = document.createElement("p");
  let paragraphThree = document.createElement("p");
  headline.innerText = "The Laughing Boar";
  paragraphOne.innerText = paragraphText;
  paragraphTwo.innerText = paragraphText;
  paragraphThree.innerText = paragraphText;

  container.appendChild(div);
  div.appendChild(headline);
  div.appendChild(paragraphOne);
  div.appendChild(paragraphTwo);
  div.appendChild(paragraphThree);
}
