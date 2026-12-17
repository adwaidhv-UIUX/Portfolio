/* =============== EDIT YOUR DETAILS HERE =============== */
const profile = {
  photo: "",        // e.g. "images/me.jpg"
  resume: "",       // e.g. "resume.pdf"
  email: "",        // your email address
  github: "",       // full profile URL
  linkedin: ""      // full profile URL
};

// level: 1 = just started, 2 = learning, 3 = comfortable with basics.
// Delete anything you have not learned.
const skills = {
  "Programming": { C: 1, Python: 1, Java: 1, JavaScript: 1 },
  "Web development": { HTML: 1, CSS: 1, JavaScript: 1 },
  "CS fundamentals": { "Data structures and algorithms": 1, "Object-oriented programming": 1, "Database management": 1, "Computer networks": 1, "Operating systems": 1 },
  "Tools": { "Git and GitHub": 1, "VS Code": 1, MySQL: 1, "Linux basics": 1 }
};

// image: path to proof, link: URL (leave "" if none)
const achievements = [
  { cat: "Academic", title: "Semester result or award", text: "Add your grade, subject rank or department recognition." },
  { cat: "Programming", title: "Coding challenge milestone", text: "Add problems solved or a contest you joined." },
  { cat: "Projects", title: "Completed project", text: "Add what you built and what you learned." },
  { cat: "Events", title: "Hackathon or presentation", text: "Add the event name and your role." },
  { cat: "Learning", title: "Online course completed", text: "Add the course, platform and skill gained." },
  { cat: "Leadership", title: "Volunteering or peer learning", text: "Add how you helped your college community." }
].map(a => ({ date: "Academic year [20XX]", image: "", link: "", ...a }));

// [title, description, technologies, github URL, demo URL, image path]
const projects = [
  ["Personal portfolio website", "A responsive site to share my journey.", "HTML, CSS, JavaScript"],
  ["Simple calculator", "Basic arithmetic with a clean keypad.", "HTML, CSS, JavaScript"],
  ["Student record system", "Add, search and update student records.", "Python"],
  ["To-do list", "Add, complete and remove daily tasks.", "JavaScript"],
  ["Library management system", "Track books, members and loans.", "Python, MySQL"],
  ["Number guessing game", "Guess a random number using hints.", "Python"],
  ["Tic-tac-toe", "A two-player board game in the browser.", "HTML, CSS, JavaScript"]
];

// [title, organisation, completion date, image path]
const certificates = ["Programming", "Python", "Web development", "Database", "Technical workshop", "Online course"]
  .map(name => [name + " certificate (sample)", "[Issuing organisation]", "[Month Year]", ""]);

// [activity, details]
const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"]
  .map(name => [name + " (sample)", "[Date] | [Event name, your role, what you learned]"]);

/* =============== PAGE CODE =============== */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
document.documentElement.classList.add("js");

// Draws a placeholder picture when no image path is given
const placeholder = label => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="220"><rect width="400" height="220" fill="#2b3660"/><text x="200" y="115" fill="#fff" font-family="sans-serif" font-size="18" text-anchor="middle">${label}</text></svg>`);
const picture = (src, label) => `<img src="${src || placeholder(label)}" alt="${label}">`;

let toastTimer;
function toast(message) {
  $("#toast").textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").textContent = "", 3000);
}
// A button that opens a URL, or explains how to add one
const linkButton = (label, url) => url
  ? `<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<button class="btn ghost" data-missing="${label}">${label}</button>`;

// Build the sections from the lists above
const levels = ["", "Just started", "Learning", "Comfortable with basics"];
$("#skillList").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3>${Object.entries(list).map(([name, n]) =>
    `<p>${name}: ${levels[n]}<progress max="3" value="${n}" aria-label="${name}"></progress></p>`).join("")}</article>`).join("");

function showAchievements(category) {
  $("#achievementList").innerHTML = achievements.filter(a => category === "All" || a.cat === category).map(a =>
    `<article class="card">${picture(a.image, "Certificate or proof")}<span class="tag">${a.cat}</span>
     <h3>${a.title} (sample)</h3><p>${a.text}</p><p>${a.date}</p>${linkButton("View link", a.link)}</article>`).join("");
}
$("#filters").innerHTML = ["All", ...new Set(achievements.map(a => a.cat))]
  .map(c => `<button class="btn filter${c === "All" ? " on" : ""}">${c}</button>`).join("");
$$(".filter").forEach(btn => btn.onclick = () => {
  $$(".filter").forEach(b => b.classList.toggle("on", b === btn));
  showAchievements(btn.textContent);
});
showAchievements("All");

$("#projectList").innerHTML = projects.map(([title, text, tech, github, demo, image]) =>
  `<article class="card">${picture(image, title + " preview")}<h3>${title}</h3><p>${text}</p>
   <span class="tag">${tech}</span><div class="row">${linkButton("GitHub", github)}${linkButton("Live demo", demo)}</div></article>`).join("");

$("#certList").innerHTML = certificates.map(([title, org, date], i) =>
  `<article class="card"><h3>${title}</h3><p>${org}<br>${date}</p><button class="btn" data-cert="${i}">View certificate</button></article>`).join("");

$("#activityList").innerHTML = activities.map(([name, info]) => `<li><h3>${name}</h3><p>${info}</p></li>`).join("");

$("#photo").src = profile.photo || placeholder("Your photo");
$$("[data-link]").forEach(a => {
  const type = a.dataset.link, value = profile[type];
  if (value) a.href = type === "email" ? "mailto:" + value : value;
  else { a.tabIndex = 0; a.dataset.missing = a.textContent; }
});

// Clicks: certificate preview and missing links
document.addEventListener("click", e => {
  const { cert, missing } = e.target.dataset;
  if (missing) toast(`${missing}: add your link in js/script.js`);
  if (cert !== undefined) {
    const [title, org, date, image] = certificates[cert];
    $("#preview h3").textContent = title;
    $("#preview img").src = image || placeholder("Certificate image");
    $("#preview img").alt = title;
    $("#preview p").textContent = `${org}, ${date}`;
    $("#preview").showModal();
  }
});
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("a[data-missing]")) e.target.click(); });
$("#preview button").onclick = () => $("#preview").close();

$("#resumeBtn").onclick = () => {
  if (!profile.resume) return toast("Add resume.pdf and set profile.resume in js/script.js");
  const a = document.createElement("a");
  a.href = profile.resume;
  a.download = "Adwaidh-resume.pdf";
  a.click();
};

// Mobile menu
function setMenu(open) {
  $("#menu").classList.toggle("open", open);
  $("#menuBtn").setAttribute("aria-expanded", open);
}
$("#menuBtn").onclick = () => setMenu(!$("#menu").classList.contains("open"));
$$("#menu a").forEach(a => a.onclick = () => setMenu(false));

// Dark / light mode (remembered if the browser allows)
const setTheme = theme => {
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch (e) {}
};
try { setTheme(localStorage.getItem("theme") || "light"); } catch (e) {}
$("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");

// Typing animation
const words = ["learning to code", "building small projects", "a curious problem-solver"];
let word = 0, letter = 0, step = 1;
function type() {
  letter += step;
  $("#typed").textContent = words[word].slice(0, letter);
  let wait = step > 0 ? 90 : 40;
  if (letter === words[word].length) { step = -1; wait = 1400; }
  else if (letter === 0) { step = 1; word = (word + 1) % words.length; }
  setTimeout(type, wait);
}
type();

// Reveal sections on scroll (threshold 0 so tall sections work on phones)
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) e.target.classList.add("visible");
}), { threshold: 0 });
$$(".reveal").forEach(s => observer.observe(s));

// Active nav link and back-to-top button
function onScroll() {
  let current = "home";
  $$("main section").forEach(s => { if (s.getBoundingClientRect().top < 150) current = s.id; });
  if (current === "education") current = "activities";
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  $$("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("#topBtn").classList.toggle("show", scrollY > 500);
}
addEventListener("scroll", onScroll);
onScroll();
$("#topBtn").onclick = () => scrollTo({ top: 0 });

// Contact form validation (no server, so it opens your email app)
$("#form").onsubmit = e => {
  e.preventDefault();
  const fields = [...e.target.querySelectorAll("input, textarea")];
  fields.forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value.trim()));
    f.classList.toggle("invalid", bad);
    f.setAttribute("aria-invalid", bad);
  });
  const status = $("#formStatus");
  const firstBad = fields.find(f => f.classList.contains("invalid"));
  if (firstBad) { firstBad.focus(); status.textContent = "Fill in every field with a valid email address."; return; }
  if (!profile.email) { status.textContent = "Form is valid, but not sent: no email address is set yet."; return; }
  const [name, email, subject, message] = fields.map(f => encodeURIComponent(f.value.trim()));
  location.href = `mailto:${profile.email}?subject=${subject}&body=${message}%0A%0AFrom: ${name} (${email})`;
  status.textContent = "Not sent yet. Finish sending it in your email app.";
};

$("#year").textContent = new Date().getFullYear();
