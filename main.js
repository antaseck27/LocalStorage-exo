// const h1 = document.getElementById("h1");
const local = JSON.parse(localStorage.getItem("user"));



// Vérifie si un nom existe déjà dans localStorage
if (local!= null) 
    {
    formulaire.style.display = "none" ;
    h1.textContent = `Bonjour ${local.nom}, tu as ${local.age} ans`;
  }
  


bouton.onclick = () => {
    const user = {
        nom: nom.value,
        age: age.value
    }

    localStorage.setItem("user", JSON.stringify(user));
    document.location.reload();
}


clear.onclick = () => {
    localStorage.clear();
    document.location.reload();
}


// function boutonAjout() {
//     // const nom = document.getElementById("nom").value;
//     localStorage.setItem("nom", nom.value);

   
//   }
  