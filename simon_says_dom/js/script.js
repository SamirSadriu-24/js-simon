
//facciamo comparire il form per i numeri generati dal pc.

const answerForm = document.getElementById("answers-form");
const confirmButton = document.getElementById("confirmButton");
const inputPc = document.querySelectorAll("#answers-form input");
const countdownContainer = document.getElementById("countdown");

let countdown = 30;

const Timer = setInterval(()=> {
    countdownContainer.textContent = countdown;
    countdown--;

    if (countdown < 0){
        clearInterval(Timer);
    }else if (countdown > 0 && countdown <= 10){
        countdownContainer.style.color = "red";

    }else if (countdown > 10 && countdown < 20){
        countdownContainer.style.color = "orange";

    }else if (countdown >= 21){
        countdownContainer.style.color = "green";
    }
}, 1000)


function ShowPcForm(answerForm, confirmButton) {
    answerForm.classList.remove("d-none");
    confirmButton.classList.remove("d-block");
    confirmButton.classList.add("d-none");
}

ShowPcForm(answerForm, confirmButton);



//facciamo generare 5 numeri casuali al pc. 

const numeroPc = [];

for (let i = 0; i < inputPc.length; i++) {
    let generatedNumber;

    do {
        generatedNumber = Math.floor(Math.random() * 50) + 1;
    } while (numeroPc.includes(generatedNumber)) {

        numeroPc.push(generatedNumber);
        inputPc[i].value = generatedNumber;
    }
}


//iniziamo a far sbucare i nuovi elementi nella pagina e modifichiamoli. 
const newIstruction = document.getElementById("instructions");

function ShowAnswerForm(answerForm, confirmButton) {
    answerForm.classList.remove("d-block");
    confirmButton.classList.remove("d-none");
    confirmButton.classList.add("d-block");
}

setTimeout(() => {
    inputPc.forEach(input => input.value = "");
    ShowAnswerForm(answerForm, confirmButton);
    newIstruction.innerText = "Ridigita i numeri che ricordi, l'ordine non importa!"
}, 31000);

//ora prendiamo i dati inseriti dall'utente una volta che pigia il bottone.

confirmButton.addEventListener("click", () => {
    const userNum = [];
    inputPc.forEach(input => {
        userNum.push(Number(input.value));
    })

    let punteggio = 0;
    userNum.forEach(num => {
        if (numeroPc.includes(num)) {
            punteggio++;
        }
    });
    
    //Ora facciamo paragonare i valori. 
    newIstruction.innerText = "Hai indovinato " + punteggio + " numero/i su " + numeroPc.length;
});




