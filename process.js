// questions is now loaded as a global variable from questions.js

let currentCategoryIndex = 0;
let answers = {};
let examStartTime = null;
let examSubmitTime = null;
let categoryScores = {};

Object.keys(questions).forEach(key => {
    answers[key] = new Array(questions[key].questions.length).fill(null);
});

function initializeExam() {
    examStartTime = new Date();
    examSubmitTime = null;
}

function showCategory(index) {
    const cat = questions[index];
    // Set header
    document.getElementById("headerTitle").innerText = cat.category;

    const questionEl = document.getElementById("question");

    let html = "";

    cat.questions.forEach((q, i) => {
        const optionsHtml = q.options
            .map((opt, idx) => {
                const id = `q${index}-${i + 1}-opt${idx + 1}`;
                const checked = answers[index][i] === opt ? "checked" : "";
                return `
                <div class="col-md-6 col-12">
                    <input 
                        type="radio" 
                        class="btn-check" 
                        name="q${index}-${i + 1}" 
                        id="${id}" 
                        value="${opt}"
                        ${checked}
                        onchange="selectAnswer(${index}, ${i}, '${opt}')"
                    >
                    <label class="btn w-100 text-start option-btn" for="${id}">
                        ${opt}
                    </label>
                </div>
                `;
            })
            .join("");

        html += `
            <div class="mb-4">
                <span class="form-label fw-bold">
                    ${i + 1}) ${q.question}
                </span>

                <div class="row g-2 p-2 w-100">
                    ${optionsHtml}
                </div>
            </div>
        `;
    });

    questionEl.innerHTML = html;

    // Update buttons
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    prevBtn.disabled = index === 0;
    if (index === Object.keys(questions).length - 1) {
        nextBtn.textContent = "Submit";
        nextBtn.onclick = submitExam;
    } else {
        nextBtn.textContent = "Next";
        nextBtn.onclick = nextCategory;
    }
}

function selectAnswer(catIndex, qIndex, answer) {
    answers[catIndex][qIndex] = answer;
}

function nextCategory() {
    if (currentCategoryIndex < Object.keys(questions).length - 1) {
        currentCategoryIndex++;
        showCategory(currentCategoryIndex);
    }
}

function prevCategory() {
    if (currentCategoryIndex > 0) {
        currentCategoryIndex--;
        showCategory(currentCategoryIndex);
    }
}

function submitExam() {
    // Check for unanswered questions
    let unansweredCount = 0;
    Object.keys(questions).forEach((key) => {
        questions[key].questions.forEach((q, i) => {
            if (answers[key][i] === null) unansweredCount++;
        });
    });

    if (unansweredCount > 0) {
        Swal.fire({
            icon: "warning",
            title: "Unanswered Questions",
            text: `You have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`,
            showCancelButton: true,
            confirmButtonText: "Yes, Submit",
            cancelButtonText: "No, Continue",
        }).then((result) => {
            if (result.isConfirmed) {
                finalizeSubmission();
            }
        });
    } else {
        finalizeSubmission();
    }
}

function finalizeSubmission() {
    examSubmitTime = new Date();
    
    // Calculate scores per category
    let totalScore = 0;
    let totalQuestions = 0;
    Object.keys(questions).forEach((key) => {
        let catScore = 0;
        questions[key].questions.forEach((q, i) => {
            if (answers[key][i] === q.answer) {
                catScore++;
                totalScore++;
            }
            totalQuestions++;
        });
        categoryScores[key] = {
            score: catScore,
            total: questions[key].questions.length,
            percentage: Math.round((catScore / questions[key].questions.length) * 100)
        };
    });

    Swal.fire({
        icon: "success",
        title: "Exam Submitted",
        html: `<div style="font-size: 16px; margin: 20px 0;">
            <p style="font-weight: bold; font-size: 24px; color: #28a745;">
                Your Score: ${totalScore}/${totalQuestions}
            </p>
        </div>`,
        confirmButtonText: "Show Result",
        cancelButtonText: "Cancel",
        showCancelButton: true,
    }).then((result) => {
        if (result.isConfirmed) {
            showResult();
        } else {
            setStep(0);
        }
    });
}

function rolloutQuestions() {
    showCategory(0);
}

function showResult() {
    document.getElementById("headerTitle").innerText = "Exam Results";
    document.getElementById("headerSubtitle").innerText = "Review your answers and scores.";
    
    // Make result scrollable
    // document.getElementById("exam").style.overflow = "visible";
    // document.getElementById("result").style.overflowY = "auto";
    
    // Calculate totals
    let totalScore = 0;
    let totalQuestions = 0;
    Object.keys(questions).forEach((key) => {
        totalScore += categoryScores[key].score;
        totalQuestions += categoryScores[key].total;
    });
    const overallPercentage = Math.round((totalScore / totalQuestions) * 100);
    
    // Determine assessment
    let assessment = "";
    if (overallPercentage >= 90) assessment = "Excellent";
    else if (overallPercentage >= 80) assessment = "Very Good";
    else if (overallPercentage >= 70) assessment = "Good";
    else if (overallPercentage >= 60) assessment = "Satisfactory";
    else assessment = "Needs Improvement";

    let html = `
        <div id="scoreSummary" class="mb-4 p-3 bg-light rounded border border-success">
            <h4 class="fw-bold mb-3">Score Summary</h4>
            <div class="row g-3">
                <div class="col-6">
                    <p class="mb-1 text-muted">Overall Score</p>
                    <h3 class="fw-bold text-success">${totalScore}/${totalQuestions}</h3>
                </div>
                <div class="col-6">
                    <p class="mb-1 text-muted">Percentage</p>
                    <h3 class="fw-bold text-success">${overallPercentage}%</h3>
                </div>
                <div class="col-12">
                    <p class="mb-1 text-muted">Assessment</p>
                    <h5 class="fw-bold text-primary">${assessment}</h5>
                </div>
            </div>
            <button class="btn btn-primary mt-3 w-100" onclick="printResult()">Print Result</button>
        </div>
    `;

    // Category breakdown
    Object.keys(questions).forEach((catKey) => {
        const cat = questions[catKey];
        const score = categoryScores[catKey];
        
        html += `
            <div class="mb-5 pb-4 border-bottom">
                <h5 class="fw-bold text-success mb-3">${cat.category} - Score: ${score.score}/${score.total} (${score.percentage}%)</h5>
        `;

        cat.questions.forEach((q, i) => {
            const userAnswer = answers[catKey][i];
            let status = "";
            let statusClass = "";
            let answerText = "";
            
            if (userAnswer === null) {
                status = "○ Unanswered";
                statusClass = "text-warning";
                answerText = "";
            } else if (userAnswer === q.answer) {
                status = "✓ Correct";
                statusClass = "text-success";
            } else {
                status = "✗ Incorrect";
                statusClass = "text-danger";
                answerText = `<small class="text-danger">Your answer: ${userAnswer}</small>`;
            }
            
            const optionsHtml = q.options
                .map((opt) => {
                    let className = "btn w-100 text-start option-btn disabled";
                    if (opt === q.answer) className += " btn-success";
                    else if (opt === userAnswer && userAnswer !== null && userAnswer !== q.answer) className += " btn-danger";
                    
                    return `
                        <div class="col-md-6 col-12">
                            <input type="radio" class="btn-check" disabled>
                            <label class="${className}" style="pointer-events: none;">
                                ${opt}
                            </label>
                        </div>
                    `;
                })
                .join("");

            html += `
                <div class="mb-4">
                    <span class="form-label fw-bold">
                        ${i + 1}. ${q.question}
                        <span class="ms-2 ${statusClass}">
                            ${status}
                        </span>
                    </span>
                    <div class="row g-2 p-2 w-100">
                        ${optionsHtml}
                    </div>
                    ${answerText}
                </div>
            `;
        });

        html += `</div>`;
    });

    document.getElementById("resultContent").innerHTML = html;
    show("result");
}

function printResult() {
    const element = document.getElementById("resultContent");
    
    // Get totals
    let totalScore = 0;
    let totalQuestions = 0;
    Object.keys(questions).forEach((key) => {
        totalScore += categoryScores[key].score;
        totalQuestions += categoryScores[key].total;
    });
    const overallPercentage = Math.round((totalScore / totalQuestions) * 100);
    
    let assessment = "";
    if (overallPercentage >= 90) assessment = "Excellent";
    else if (overallPercentage >= 80) assessment = "Very Good";
    else if (overallPercentage >= 70) assessment = "Good";
    else if (overallPercentage >= 60) assessment = "Satisfactory";
    else assessment = "Needs Improvement";

    const formatTime = (date) => {
        return new Date(date).toLocaleString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    };

    let pdfContent = `
        <div style="font-family: 'Segoe UI', sans-serif; padding: 0px; max-width: 800px;">
            <h2 style="text-align: center; font-weight: bold; color: #198754; margin-bottom: 10px;">EXAM RESULT REPORT</h2>
            
            <h6 style="border-bottom: 2px solid #198754; padding-bottom: 10px; margin-bottom: 20px;">Student Information</h6>
            <table style="width: 100%; margin-bottom: 20px;">
                <tr>
                    <td style="padding: 8px;"><strong>Name:</strong></td>
                    <td style="padding: 8px;">${studentInfo.lastName}, ${studentInfo.firstName} ${studentInfo.middleName}</td>
                </tr>
                <tr>
                    <td style="padding: 8px;"><strong>Campus:</strong></td>
                    <td style="padding: 8px;">${studentInfo.campus}</td>
                </tr>
                <tr>
                    <td style="padding: 8px;"><strong>Course:</strong></td>
                    <td style="padding: 8px;">${studentInfo.course}</td>
                </tr>
            </table>

            <h6 style="border-bottom: 2px solid #198754; padding-bottom: 10px; margin-bottom: 20px;">Exam Session</h6>
            <table style="width: 100%; margin-bottom: 20px;">
                <tr>
                    <td style="padding: 8px;"><strong>Start Time:</strong></td>
                    <td style="padding: 8px;">${formatTime(examStartTime)}</td>
                </tr>
                <tr>
                    <td style="padding: 8px;"><strong>Submit Time:</strong></td>
                    <td style="padding: 8px;">${formatTime(examSubmitTime)}</td>
                </tr>
            </table>

            <h6 style="border-bottom: 2px solid #198754; padding-bottom: 10px; margin-bottom: 20px;">Overall Score</h6>
            <table style="width: 100%; margin-bottom: 20px;">
                <tr>
                    <td style="padding: 8px;"><strong>Total Score:</strong></td>
                    <td style="padding: 8px;">${totalScore}/${totalQuestions}</td>
                </tr>
                <tr>
                    <td style="padding: 8px;"><strong>Percentage:</strong></td>
                    <td style="padding: 8px;">${overallPercentage}%</td>
                </tr>
                <tr>
                    <td style="padding: 8px;"><strong>Assessment:</strong></td>
                    <td style="padding: 8px; font-weight: bold; color: #198754;">${assessment}</td>
                </tr>
            </table>

            <h6 style="border-bottom: 2px solid #198754; padding-bottom: 10px; margin-bottom: 20px;">Score Per Category</h6>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr style="background-color: #e8f5e9;">
                    <th style="padding: 10px; text-align: left; border: 1px solid #ddd;"><strong>Category</strong></th>
                    <th style="padding: 10px; text-align: center; border: 1px solid #ddd;"><strong>Score</strong></th>
                    <th style="padding: 10px; text-align: center; border: 1px solid #ddd;"><strong>Percentage</strong></th>
                </tr>
    `;

    Object.keys(questions).forEach((key) => {
        const cat = questions[key];
        const score = categoryScores[key];
        pdfContent += `
                <tr>
                    <td style="padding: 10px; border: 1px solid #ddd;">${cat.category}</td>
                    <td style="padding: 10px; text-align: center; border: 1px solid #ddd;">${score.score}/${score.total}</td>
                    <td style="padding: 10px; text-align: center; border: 1px solid #ddd;">${score.percentage}%</td>
                </tr>
        `;
    });

    pdfContent += `
            </table>

            <p style="text-align: center; margin-top: 30px; color: #666; font-size: 12px;">
                This is an official exam result report generated on ${new Date().toLocaleDateString()}
            </p>
        </div>
    `;

    const opt = {
        margin: 10,
        filename: `exam-result-${studentInfo.firstName}-${studentInfo.lastName}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
    };

    html2pdf().set(opt).from(pdfContent).save();
}

rolloutQuestions();
