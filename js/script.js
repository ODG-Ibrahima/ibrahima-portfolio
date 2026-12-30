// Année du pied de page
document.getElementById("year").textContent = new Date().getFullYear();

// Affiche les icônes Lucide
if (window.lucide) lucide.createIcons();

// Ferme le menu mobile après un clic sur un lien
const menu = document.querySelector("details.dropdown");
menu.querySelectorAll("a").forEach((lien) => lien.addEventListener("click", () => menu.removeAttribute("open")));

// Formulaire de contact (Web3Forms)
const fenetre = document.getElementById("contact-modal");
const formulaire = document.getElementById("contact-form");
const statut = document.getElementById("contact-statut");

document.querySelectorAll("[data-contact]").forEach((bouton) =>
  bouton.addEventListener("click", (e) => {
    e.preventDefault();
    statut.textContent = "";
    fenetre.showModal();
  })
);
document.getElementById("contact-fermer").addEventListener("click", () => fenetre.close());

formulaire.addEventListener("submit", async (e) => {
  e.preventDefault(); // on reste sur la page
  const envoyer = formulaire.querySelector('[type="submit"]');
  envoyer.disabled = true;
  statut.textContent = "Envoi en cours…";
  try {
    const reponse = await fetch(formulaire.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(formulaire),
    });
    const resultat = await reponse.json();
    if (!resultat.success) throw new Error(resultat.message);
    formulaire.reset();
    statut.textContent = "Message envoyé, merci !";
  } catch (erreur) {
    statut.textContent = "L'envoi a échoué. Réessayez ou contactez-moi sur LinkedIn.";
  }
  envoyer.disabled = false;
});
