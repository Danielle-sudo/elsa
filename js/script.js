

document.addEventListener("DOMContentLoaded", function(){
    const formulaire = document.getElementById("reservationForm");
    const zoneMessage = document.getElementById("reservationMessage");
    const champDate = document.getElementById("date");
    const pad = n => String(n).padStart(2, "0");
    function dateDuJour(){
        const d = new Date();
        return `${d.getFullYear()}-${pad(d.getMonth() +1)}-${pad(d.getDate())}`;
    }
    champDate.min = dateDuJour();
    function afficherMessage(texte, type){
        zoneMessage.innerHTML = "";
        const alerte = document.createElement("div");
        alerte.className = `alert alert-${type}`;
        alerte.textContent = texte;
        zoneMessage.appendChild(alerte);
    }
    formulaire.addEventListener("submit", function(event){
        event.preventDefault();
        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
         const telephone = document.getElementById("Telephone").value.trim();
        // const telephoneValide = /^6[0-9]{8}$/.test(telephone);
        const date = champDate.value;
        const heure = document.getElementById("heure").value;
        const personnes = Document.getElementById("personnes").value
        if(!nom || !email || !telephone || !date || !heure || !personnes){
            alert("veillrz remplir tout les champs obligatoire.", "danger");
              return
        }
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          afficherMessage("veuillez entrer une adresse email valide.", "danger")
          return
        }
         if(!/^6[0-9]{8}$/.test(telephone)){
            afficherMessage("veuillez choisir une numero de telephone valide (ex: 6XX XXX XXX).", "danger");
            return
        } 
        const [annee, mois, jour] = date.split("-").map(Number);
        const dateChoisie = new Date(annee, mois - 1, jour);
        const aujourdHui = new Date();
        aujourdHui.setHours(0, 0, 0, 0);
        if(dateChoisie < aujourdHui){
            afficherMessage("veuillez choisir une date future.", "danger");
            return
        }
        afficherMessage("Merci ! votre demande de reservation a bien ete enregistree.", "success");
        formulaire.reset();
        champDate.min = dateDuJour();
    });
    const formContact = document.getElementById("contactForm");
    const zoneContact = document.getElementById("contactMessage");
    formContact.addEventListener("submit", function(event){
        event.preventDefault();
        zoneContact.innerHTML = "";
        const alerte = document.createElement("div");
        alerte.className = "alert alert-success";
        alerte.textContent = "merci pour votre message nous vous repondrons rapidement";
         zoneContact.appendChild(alerte);
         formContact.reset();
    });
});
//const telephoneValide = /^6[0-9]{8}$/.test(telephone);
