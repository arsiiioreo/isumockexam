// Variables
let step = 0;

let headerTitle = document.getElementById("headerTitle");
let headerSubtitle = document.getElementById("headerSubtitle");

//  Functions
function setStep(x) {
    step = x;

    if (step === 0) {
        step0();
    } else if (step === 1) {
        step1();
    } else if (step === 2) {
        step2();
    }
}

function show(what) {
    let ids = ["info", "instructions", "exam", "result"];

    for (let i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).classList.add("d-none");
    }

    document.getElementById(what).classList.remove("d-none");
}

function step0() {
    headerTitle.innerText = "Student Information";
    headerSubtitle.innerText = "Please fill out the form below.";

    show("info");
}

function step1() {
    headerTitle.innerText = "Instructions";
    headerSubtitle.innerText = "Before proceeding to the exam, please read the instructions below.";

    show("instructions");
}

function step2() {
    headerTitle.innerText = "Exam";
    headerSubtitle.innerText = "Read the questions carefully.";

    // Reset overflow for exam view
    document.getElementById("exam").style.overflow = "hidden";

    show("exam");
}

setStep(0);
