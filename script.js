const metier = document.querySelector(".metier");
metier.textContent = "Développeur Junior";
const dispo = document.createElement("p");
dispo.textContent = "Disponible immédiatement";
document.querySelector("header div").append(dispo);
document.querySelector("#annee").textContent = new Date().getFullYear();
const btnTel = document.querySelector("#btn-tel");
const tel = document.querySelector("#tel");

btnTel.addEventListener("click", function () {
  if (tel.hidden) {
    tel.hidden = false;
    btnTel.textContent = "Masquer mon numéro";
  } else {
    tel.hidden = true;
    btnTel.textContent = "Afficher mon numéro";

  }
});

const competences = ["JAVASCRIPT", "laravel", "SQL", "Canva"];
console.log(competences.length);
const liste = document.querySelector("#competences");

competences.forEach(function (competence) {
  const li = document.createElement("li");
  li.textContent = competence;
  liste.append(li);
});

const recherche = document.querySelector("#recherche");

recherche.addEventListener("input", function () {
  const mot = recherche.value.toLowerCase();
  liste.querySelectorAll("li").forEach(function (li) {
    li.hidden = !li.textContent.toLowerCase().includes(mot);
  });
});


const experiences = [
  { poste: "Stagiaire IT", entreprise: "GENIUS GROUPS, Cocody Abatta", annees: "2025 – 2026" },
  { poste: "Stagiaire Développeur", entreprise: "Thor technologie", annees: "2026" }
];

const zone = document.querySelector("#experiences");

experiences.forEach(function (e) {
  zone.innerHTML += `<h3>${e.poste}</h3><p>${e.entreprise} · ${e.annees}</p>`;
});
const formulaire = document.querySelector("#contact-form");
const merci = document.querySelector("#merci");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

const nom = document.querySelector("#nom").value.trim();

if (nom === "") {
   merci.textContent = "Écris ton nom avant d'envoyer.";
return;
  }
merci.textContent = `Merci ${nom} ! Je te réponds très vite.`;
});

const btnTheme = document.querySelector("#btn-theme")

if ( localStorage.getItem("theme")=== "sombre") {
  document.body.classList.add("sombre");
}

btnTheme.addEventListener("click", function () {
  const sombre = document.body.classList.toggle("sombre");
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});
console.log(localStorage.getItem("theme"));
