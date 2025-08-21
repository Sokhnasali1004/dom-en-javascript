// EXERCICE 1
document.getElementById('changer1').addEventListener('click',function(){
    document.getElementById('message1').textContent = 'Bienvenue dans le DOM Sokhna_Sali';
});
// EXERCICE 2
document.getElementById('changer2').addEventListener('click',function(){
   document.getElementById('message2').style.color = 'red';
   document.getElementById('message2').style.fontSize= '25px';
});
// EXERCICE 3
let compteur = 0;
document.getElementById('incrementer').addEventListener('click',function(){
    compteur++;
    document.getElementById('compteur').textContent= compteur;
});    
// EXERCICE 4
let numeroElement = 1;
document.getElementById('ajouter').addEventListener('click',function(){
    const li = document.createElement('li');
    li.textContent = 'Élément ' + numeroElement;
    document.getElementById('liste').appendChild(li);
    numeroElement++;
});
// EXERCICE 5
    document.getElementById('taches').addEventListener('click', function(e) {
            if (e.target.classList.contains('supprimer')) {
                e.target.parentElement.remove();
            }
        });
// EXERCICE 6
let nom = '';
document.getElementById('valider').addEventListener('click', function() {
    nom = document.getElementById('nom').value;
    document.getElementById('resultat').textContent = 'Bonjour ' + nom;
})
// EXERCICE 7

