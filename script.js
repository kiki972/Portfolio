function scrollToContact() {
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

function sendMessage(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  
  if (name && email && message) {
    document.getElementById('form-response').textContent = "Merci pour votre message, " + name + " !";
  } else {
    document.getElementById('form-response').textContent = "Veuillez remplir tous les champs.";
  }

  // Ici tu pourrais ajouter un vrai envoi via AJAX si besoin.
  return false;
}
