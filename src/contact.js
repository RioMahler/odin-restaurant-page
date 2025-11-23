export function Contact() {
  let container = document.querySelector("#content");

  let headline = document.createElement("h1");
  let div = document.createElement("div");
  let form = document.createElement("form");
  let name = document.createElement("label");
  let nameField = document.createElement("input");
  let email = document.createElement("label");
  let emailField = document.createElement("input");
  let message = document.createElement("label");
  let messageArea = document.createElement("textarea");
  let button = document.createElement("button");

  headline.innerText = "Contact";
  name.innerText = "Name";
  email.innerText = "E-Mail";
  message.innerText = "Message";
  button.innerText = "Submit";

  name.htmlFor = "name";
  nameField.id = "name";
  nameField.name = "name";
  nameField.type = "text";
  email.htmlFor = "email";
  emailField.id = "email";
  emailField.name = "email";
  emailField.type = "email";
  message.htmlFor = "message";
  messageArea.id = "message";
  messageArea.name = "message";

  container.appendChild(div);
  div.appendChild(headline);
  div.appendChild(form);
  form.appendChild(name);
  form.appendChild(nameField);
  form.appendChild(email);
  form.appendChild(emailField);
  form.appendChild(message);
  form.appendChild(messageArea);
  form.appendChild(button);
}
