let studentInfo = {
    lastName: "",
    firstName: "",
    middleName: "",
    course: "",
    campus: "",
};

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
            text: "Please fill all required fields!",
        });
        return;
    }

    Swal.fire({
        icon: "question",
        title: "Confirm Information",
        text: "I confirm that the information I provided is correct.",
        confirmButtonText: "Yes, it is correct",
        cancelButtonText: "No, I need to edit",
        showCancelButton: true,
        reverseButtons: true,
    }).then((res) => {
        if (res.isConfirmed) {
            setStep(1);
        }
    });
}

function countdown() {
    let count = "--";
    let timerInterval;
    let timerTimeout;

    Swal.fire({
        html: `<p class="pt-4">Get ready, the exam will start in...</p>
           <b class="fs-1">${count}</b>`,
        timerProgressBar: true,
        showConfirmButton: true,
        confirmButtonText: "Cancel",
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            const b = Swal.getHtmlContainer().querySelector("b");
            const beep = new Audio("beep.mp3");
            const go = new Audio("go.mp3");

            timerTimeout = setTimeout(() => {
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
                    }
                    count--;
                }, 1000);
            }, 800);
        },
    }).then((result) => {
        if (result.isConfirmed) {
            // Cancel clicked
            clearTimeout(timerTimeout); // cancel the pending timeout
            clearInterval(timerInterval); // cancel the interval if it started
            Swal.close();
            setStep(1); // back to instructions
        }
    });
}

const hour = 1.5;
let minute = 60;
let second = 60;
let examTimer = hour * (minute * second);
const timer = document.getElementById("timer");
const time = document.getElementById("time");

function startExam() {
    const exam_ending = new Audio("timer_ending.mp3");
    setStep(2); // Start exam
    time.classList.remove("d-none");
    time.classList.add("d-flex");

    // Reset question navigation
    currentCategoryIndex = 0;
    answers = {};
    Object.keys(questions).forEach(key => {
        answers[key] = new Array(questions[key].questions.length).fill(null);
    });
    initializeExam();
    showCategory(0);

    const interval = setInterval(() => {
        // Decrease total seconds
        if (examTimer == 8) {
            timer.classList.replace("text-bg-secondary", "text-bg-danger");
            exam_ending.currentTime = 0;
            exam_ending.play();
        }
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
                    const ended = new Audio("time_ended.mp3");
                    ended.play();
                    time.classList.add("d-none");
                    setTimeout(() => {
                        setStep(1);
                    }, exitTime);
                },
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
