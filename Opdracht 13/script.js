let leeftijdcheck = prompt("Wat is je leeftijd?");
leeftijdcheck = parseInt(leeftijdcheck);
if (leeftijdcheck >= 18) {
    document.getElementById("title").innerText = "Welkom!";
}else {
    document.getElementById("title").innerText = "Je mag niet naar binnen!";
}