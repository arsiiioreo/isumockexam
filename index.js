
var questions = {
    0: {
        category: "English Proficiency",
        items: 10,
        questions: [
            { question: "Synonym of 'Rapid'", options: ["Slow", "Fast", "Late", "Weak"], answer: "Fast" },
            { question: "Correct sentence?", options: ["He go to school.", "He goes to school.", "He going school.", "He gone school."], answer: "He goes to school." },
            { question: "Plural of 'child'", options: ["Childs", "Children", "Childes", "Childrens"], answer: "Children" },
            { question: "Opposite of 'Ancient'", options: ["Old", "Modern", "Past", "Historic"], answer: "Modern" },
            { question: "Correct spelling", options: ["Recieve", "Receive", "Receeve", "Receve"], answer: "Receive" },
            { question: "Fill: She is good ___ math.", options: ["in", "on", "at", "to"], answer: "at" },
            { question: "Meaning of 'Fragile'", options: ["Strong", "Breakable", "Heavy", "Solid"], answer: "Breakable" },
            { question: "Correct tense: Yesterday, I ___ a movie.", options: ["watch", "watched", "watching", "watches"], answer: "watched" },
            { question: "Choose correct pronoun: ___ are going home.", options: ["Them", "They", "Him", "Her"], answer: "They" },
            { question: "Synonym of 'Big'", options: ["Tiny", "Large", "Short", "Thin"], answer: "Large" }
        ]
    },

    1: {
        category: "Mathematics",
        items: 10,
        questions: [
            { question: "15 + 25 =", options: ["35", "40", "45", "50"], answer: "40" },
            { question: "12 × 3 =", options: ["24", "36", "48", "30"], answer: "36" },
            { question: "100 ÷ 4 =", options: ["20", "25", "30", "40"], answer: "25" },
            { question: "Square of 9", options: ["18", "27", "81", "72"], answer: "81" },
            { question: "Solve: x + 5 = 10", options: ["3", "5", "10", "15"], answer: "5" },
            { question: "50% of 200", options: ["50", "100", "150", "200"], answer: "100" },
            { question: "Perimeter of square (side=4)", options: ["12", "16", "20", "8"], answer: "16" },
            { question: "10² =", options: ["20", "100", "200", "10"], answer: "100" },
            { question: "7 × 8 =", options: ["54", "56", "58", "60"], answer: "56" },
            { question: "120 ÷ 10 =", options: ["10", "12", "14", "16"], answer: "12" }
        ]
    },

    2: {
        category: "Science",
        items: 10,
        questions: [
            { question: "Basic unit of life", options: ["Atom", "Cell", "Organ", "Molecule"], answer: "Cell" },
            { question: "Planet closest to sun", options: ["Earth", "Venus", "Mercury", "Mars"], answer: "Mercury" },
            { question: "Gas we breathe in", options: ["CO2", "Oxygen", "Nitrogen", "Hydrogen"], answer: "Oxygen" },
            { question: "Water formula", options: ["CO2", "H2O", "O2", "NaCl"], answer: "H2O" },
            { question: "Center of solar system", options: ["Earth", "Moon", "Sun", "Mars"], answer: "Sun" },
            { question: "Force pulling objects", options: ["Magnetism", "Gravity", "Energy", "Motion"], answer: "Gravity" },
            { question: "Organ for breathing", options: ["Heart", "Lungs", "Brain", "Liver"], answer: "Lungs" },
            { question: "Plant process for food", options: ["Respiration", "Photosynthesis", "Digestion", "Evaporation"], answer: "Photosynthesis" },
            { question: "States of matter count", options: ["2", "3", "4", "5"], answer: "3" },
            { question: "Energy from sun", options: ["Thermal", "Solar", "Wind", "Nuclear"], answer: "Solar" }
        ]
    },

    3: {
        category: "Abstract Reasoning",
        items: 10,
        questions: [
            { question: "2,4,6,8,?", options: ["9","10","11","12"], answer: "10" },
            { question: "5,10,20,40,?", options: ["60","70","80","90"], answer: "80" },
            { question: "Odd one out", options: ["Dog","Cat","Car","Cow"], answer: "Car" },
            { question: "A,B,C,D,?", options: ["E","F","G","H"], answer: "E" },
            { question: "3,6,9,?", options: ["10","11","12","13"], answer: "12" },
            { question: "Mirror of 2", options: ["S","Z","2","N"], answer: "S" },
            { question: "Triangle sides?", options: ["2","3","4","5"], answer: "3" },
            { question: "1,1,2,3,5,?", options: ["6","7","8","9"], answer: "8" },
            { question: "Opposite of hot", options: ["Warm","Cold","Cool","Freeze"], answer: "Cold" },
            { question: "Sun:Day :: Moon:?", options: ["Night","Light","Sky","Star"], answer: "Night" }
        ]
    },

    4: {
        category: "General Information",
        items: 10,
        questions: [
            { question: "Capital of Philippines", options: ["Cebu","Manila","Davao","Baguio"], answer: "Manila" },
            { question: "Philippine national hero", options: ["Bonifacio","Rizal","Aguinaldo","Quezon"], answer: "Rizal" },
            { question: "Independence year PH", options: ["1896","1898","1901","1945"], answer: "1898" },
            { question: "Current continent of PH", options: ["Europe","Asia","Africa","Australia"], answer: "Asia" },
            { question: "Currency of PH", options: ["Dollar","Peso","Yen","Won"], answer: "Peso" },
            { question: "Largest ocean", options: ["Atlantic","Pacific","Indian","Arctic"], answer: "Pacific" },
            { question: "PH language", options: ["English","Spanish","Filipino","Chinese"], answer: "Filipino" },
            { question: "President lives in?", options: ["Congress","Malacañang","Senate","Court"], answer: "Malacañang" },
            { question: "Longest river PH", options: ["Cagayan","Pasig","Agusan","Pampanga"], answer: "Cagayan" },
            { question: "Earth shape", options: ["Flat","Round","Cube","Triangle"], answer: "Round" }
        ]
    },

    5: {
        category: "Reading Comprehension",
        items: 10,
        questions: [
            {
                question: "Passage: 'The sun rises in the east.' What is the main idea?",
                options: ["Sun sets west","Sun rises east","Moon rises","Stars shine"],
                answer: "Sun rises east"
            },
            {
                question: "Passage: 'Plants need water to grow.' What do plants need?",
                options: ["Air","Water","Fire","Soil"],
                answer: "Water"
            },
            {
                question: "Passage: 'Birds can fly.' What can birds do?",
                options: ["Swim","Run","Fly","Dig"],
                answer: "Fly"
            },
            {
                question: "Passage: 'Fish live in water.' Where do fish live?",
                options: ["Land","Air","Water","Trees"],
                answer: "Water"
            },
            {
                question: "Passage: 'Fire is hot.' What is fire?",
                options: ["Cold","Hot","Wet","Soft"],
                answer: "Hot"
            },
            {
                question: "Passage: 'Ice is cold.' Ice is?",
                options: ["Hot","Warm","Cold","Dry"],
                answer: "Cold"
            },
            {
                question: "Passage: 'Dogs bark.' Dogs?",
                options: ["Meow","Bark","Fly","Swim"],
                answer: "Bark"
            },
            {
                question: "Passage: 'Rain is wet.' Rain is?",
                options: ["Dry","Hot","Wet","Cold"],
                answer: "Wet"
            },
            {
                question: "Passage: 'Books are for reading.' Books?",
                options: ["Writing","Reading","Eating","Playing"],
                answer: "Reading"
            },
            {
                question: "Passage: 'Cars move fast.' Cars?",
                options: ["Slow","Fast","Stop","Fly"],
                answer: "Fast"
            }
        ]
    }
};


let studentInfo = {
    lastName: '',
    firstName: '',
    middleName: '',
    course: "",
    campus: ""
}

function verifyStudent() {
    // Capture student info
    studentInfo.lastName = document.getElementById("lastname").value.trim();
    studentInfo.firstName = document.getElementById("firstname").value.trim();
    studentInfo.middleName = document.getElementById("middlename").value.trim();
    studentInfo.course = document.getElementById("course").value.trim();
    studentInfo.campus = document.getElementById("campus").value.trim();

    // Basic validation
    if (!studentInfo.lastName || !studentInfo.firstName || !studentInfo.course || !studentInfo.campus) {
        Swal.fire({
            icon: "error",
            title: "Missing Input",
            text: "Please fill all required fields!"
        });
        return;
    }

    Swal.fire({
        icon: "question",
        title: 'Confirm Information',
        text: 'I confirm that the information I provided is correct.',
        confirmButtonText: 'Yes, it is correct',
        cancelButtonText: 'No, I need to edit',
        showCancelButton: true,
        reverseButtons: true
    }).then((res) => {
        if (res.isConfirmed) {
            setStep(1);
        }
    });

}

function countdown() {
    let count = "--";
    let timerInterval;

    Swal.fire({
        html: `
            <p class="pt-4">Get ready, the exam will start in...</p>
            <b class="fs-1">${count}</b>
        `,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonText: "Cancel",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            const b = Swal.getHtmlContainer().querySelector('b');
            const beep = new Audio('beep.mp3');
            const go = new Audio('go.mp3');
            
            setTimeout(() => {
                count = 3;
                
                timerInterval = setInterval(() => {
                    
                    if (count > 0) {
                        beep.currentTime = 0;
                        beep.play();
                        b.textContent = count;
                    } else if (count === 0) {
                        go.currentTime = 0;
                        go.play();
    
                        b.textContent = "GO!";
                    } else {
                        clearInterval(timerInterval);
                        Swal.close();
                        startExam();
                        setStep(2); // Start exam
                    }
                    count--;
                }, 1000);
    
            }, 1000);
        }
    }).then((result) => {
        if (result.isConfirmed) { // Cancel clicked
            clearInterval(timerInterval);
            Swal.close();
            setStep(1); // Back to instructions / Step 1
        }
    });
}

let hour = 0;
let minute = 60;
let second = 60;
let examTimer = hour * (minute * second);
const timer = document.getElementById('timer');
const time = document.getElementById('time');

function startExam() {
    time.classList.remove("d-none");
    const interval = setInterval(() => {
        // Decrease total seconds
        examTimer--;
        if (examTimer < 0) {
            clearInterval(interval);
            let exitTime = 5000;
            Swal.fire({
                icon: "error",
                title: "Time's Up!",
                text: "Time has ended, auto-submitting exam.",
                timer: exitTime,
                timerProgressBar: true,
                showConfirmButton: false,
                allowOutsideClick: false,
                allowEscapeKey: false,
                didOpen: () => {
                    const ended = new Audio('time_ended.mp3');
                    ended.play();
                    time.classList.add("d-none");
                    setTimeout(() => {
                        setStep(1);
                    }, exitTime);
                }
            });
            return;
        }

        // Calculate hours, minutes, seconds
        let hours = Math.floor(examTimer / 3600);
        let minutes = Math.floor((examTimer % 3600) / 60);
        let seconds = examTimer % 60;

        // Format to HH:MM:SS
        hours = hours.toString().padStart(2, "0");
        minutes = minutes.toString().padStart(2, "0");
        seconds = seconds.toString().padStart(2, "0");

        // Update the timer span
        timer.textContent = `${hours}:${minutes}:${seconds}`;

    }, 1000);
}