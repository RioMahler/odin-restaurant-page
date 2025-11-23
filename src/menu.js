export function Menu() {
  let container = document.querySelector("#content");
  let div = document.createElement("div");
  let headline = document.createElement("h1");
  let table = document.createElement("table");
  let tableRowOne = document.createElement("tr");
  let tableRowTwo = document.createElement("tr");
  let tableRowThree = document.createElement("tr");
  let tableRowFour = document.createElement("tr");
  let tableheadOne = document.createElement("th");
  let tableheadTwo = document.createElement("th");
  let tableDataOne = document.createElement("td");
  let tableDataTwo = document.createElement("td");
  let tableDataThree = document.createElement("td");
  let tableDataFour = document.createElement("td");
  let tableDataFive = document.createElement("td");
  let tableDataSix = document.createElement("td");

  headline.innerText = "Menu";
  tableheadOne.innerText = "Meal";
  tableheadTwo.innerText = "Price";
  tableDataOne.innerText = "Something";
  tableDataTwo.innerText = "3.99€";
  tableDataThree.innerText = "Something else";
  tableDataFour.innerText = "19.99€";
  tableDataFive.innerText = "Anything";
  tableDataSix.innerText = "Free";

  container.appendChild(div);
  div.appendChild(headline);
  div.appendChild(table);
  table.appendChild(tableRowOne);
  table.appendChild(tableRowTwo);
  table.appendChild(tableRowThree);
  table.appendChild(tableRowFour);
  tableRowOne.appendChild(tableheadOne);
  tableRowOne.appendChild(tableheadTwo);
  tableRowTwo.appendChild(tableDataOne);
  tableRowTwo.appendChild(tableDataTwo);
  tableRowThree.appendChild(tableDataThree);
  tableRowThree.appendChild(tableDataFour);
  tableRowFour.appendChild(tableDataFive);
  tableRowFour.appendChild(tableDataSix);
}
