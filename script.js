console.log("Portfolio loaded.");


const themeButton = document.querySelector("#themeToggle");

themeButton.addEventListener("click", function () {

  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark ? "☀️ Light" : "🌙 Dark";
});


const menuButton = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");
const linkItems = document.querySelectorAll("#navLinks a");

function closeMenu() {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰ Menu";
}

menuButton.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
  menuButton.textContent = isOpen ? "✕ Close" : "☰ Menu";
});


linkItems.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});


const tools = ["HTML5", "CSS3", "JavaScript", "VS Code", "Git", "GitHub"];
const toolsRow = document.querySelector("#toolsRow");

tools.forEach((tool) => {
  const chip = document.createElement("span");
  chip.classList.add("tag");
  chip.textContent = tool;
  toolsRow.appendChild(chip);
});


const projects = [
  {
    id: 1,
    title: "QR Code Component",
    description:
      "A small card that shows a QR code with a short title and text, built to practice careful layout.",
    tags: ["HTML", "CSS"],
    github: "https://github.com/ahlamnuru/qr-code-component",
    live: "https://qr-code-component-seven-drab.vercel.app/",
  },
  {
    id: 2,
    title: "Blog Preview Card",
    description:
      "A blog preview card with an image, a category label, a title, a short description and an author.",
    tags: ["HTML", "CSS"],
    github: "https://github.com/ahlamnuru/Blog-preview-card",
    live: "https://blog-preview-card-rust-sigma.vercel.app/",
  },
];

const projectsGrid = document.querySelector("#projectsGrid");
const projectCount = document.querySelector("#projectCount");

function createLink(text, url) {
  const link = document.createElement("a");
  link.textContent = text;
  link.setAttribute("href", url);
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener");
  return link;
}

function createProjectCard(project) {
  const card = document.createElement("article");

  const title = document.createElement("h3");
  title.textContent = project.title;

  const description = document.createElement("p");
  description.textContent = project.description;

  const tagBox = document.createElement("p");
  project.tags.forEach(function (tagName) {
    const tag = document.createElement("span");
    tag.classList.add("tag");
    tag.textContent = tagName;
    tagBox.appendChild(tag);
  });

  card.appendChild(title);
  card.appendChild(description);
  card.appendChild(tagBox);
  card.appendChild(createLink("View project", project.github));
  card.appendChild(createLink("Live View", project.live));

  return card;
}

function showProjects() {
  projectsGrid.innerHTML = ""; 

  for (let project of projects) {
    projectsGrid.appendChild(createProjectCard(project));
  }

  projectCount.textContent = `Showing ${projects.length} projects`;
}

showProjects();


const contactForm = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
const messageCount = document.querySelector("#messageCount");
const formFeedback = document.querySelector("#formFeedback");

function showError(input, errorBox, message) {
  errorBox.textContent = message;
  if (message === "") {
    input.classList.remove("invalid");
  } else {
    input.classList.add("invalid");
  }
}

function isValidEmail(email) {
  if (email.includes(" ")) {
    return false;
  }
  const parts = email.split("@");
  if (parts.length !== 2) {
    return false; 
  }
  const localPart = parts[0];
  const domain = parts[1];
  const dotPosition = domain.indexOf(".");
  return localPart !== "" && dotPosition > 0 && dotPosition < domain.length - 1;
}

function checkName() {
  const value = nameInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Please enter your name.";
  } else if (value.length < 3) {
    message = "Your name must be at least 3 characters.";
  }

  showError(nameInput, nameError, message);
  return message === "";
}

function checkEmail() {
  const value = emailInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Please enter your email.";
  } else if (!isValidEmail(value)) {
    message = "Please enter a valid email, for example name@example.com.";
  }

  showError(emailInput, emailError, message);
  return message === "";
}

function checkMessage() {
  const value = messageInput.value.trim();
  let message = "";

  if (value === "") {
    message = "Please write a message.";
  } else if (value.length < 10) {
    message = "Your message must be at least 10 characters.";
  }

  showError(messageInput, messageError, message);
  return message === "";
}

contactForm.addEventListener("input", function (event) {
  switch (event.target.id) {
    case "name":
      showError(nameInput, nameError, "");
      break;
    case "email":
      showError(emailInput, emailError, "");
      break;
    case "message":
      showError(messageInput, messageError, "");
      messageCount.textContent = `${messageInput.value.length} characters (minimum 10)`;
      break;
    default:
      break;
  }
});

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nameOk = checkName();
  const emailOk = checkEmail();
  const messageOk = checkMessage();

  formFeedback.classList.remove("success");
  formFeedback.classList.remove("failure");

  if (nameOk && emailOk && messageOk) {
    formFeedback.textContent = `Thank you, ${nameInput.value.trim()}! Your message was received.`;
    formFeedback.classList.add("success");

    nameInput.value = "";
    emailInput.value = "";
    messageInput.value = "";
    messageCount.textContent = "0 characters (minimum 10)";
  } else {
    formFeedback.textContent = "Please fix the errors above and try again.";
    formFeedback.classList.add("failure");
  }
});