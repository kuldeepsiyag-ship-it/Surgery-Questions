
const questions = [
    {
        question: "The cystohepatic triangle is also called:",
        options: ["Cardiac triangle", "Calot's triangle", "Pyloric triangle", "All of them"],
        answer: 1
    },
    {
        question: "Main functions of the liver are:",
        options: [
            "Maintaining core body temperature",
            "PH balance and correction of lactic acidosis",
            "Synthesis of clotting factors",
            "All of them"
        ],
        answer: 3
    },
    {
        question: "The inguinal-scrotal hernia is differentiated from all the following except:",
        options: [
            "Varicocele",
            "Aneurisms of v. Saphena magna",
            "Tumour of the testis",
            "Hydrocele"
        ],
        answer: 1
    },
    {
        question: "Complications of gallstones can be:",
        options: [
            "Acute cholecystitis",
            "Empyema of the gall bladder",
            "Biliary obstruction",
            "All of them"
        ],
        answer: 3
    },
    {
        question: "What organs take part in the development of sliding hernia?",
        options: [
            "Jejunum and Ileum",
            "Sigmoid and descending colon",
            "Blind gut and urinary bladder",
            "Omentum"
        ],
        answer: 2
    },
    {
        question: "The gallbladder derives its blood supply from:",
        options: [
            "Cystic artery",
            "Right hepatic artery",
            "Superior mesenteric artery",
            "All of them"
        ],
        answer: 0
    },
    {
        question: "Surgical treatment of resectable malignant tumours of the duodenum:",
        options: [
            "Whipple's procedure",
            "Billroth II gastrectomy",
            "Liechtenstein's procedure",
            "All of them"
        ],
        answer: 0
    },
    {
        question: "Anatomical divisions of the stomach are all except:",
        options: [
            "Cardia",
            "Fundus",
            "Ampulla of Vater",
            "Pylorus"
        ],
        answer: 2
    },
    {
        question: "Surgical treatment in gastric ulcers is indicated in all the following situations except:",
        options: [
            "The ulcer fails to heal after 8-12 weeks of medical therapy or recurs",
            "Gastric outlet obstruction",
            "Malignancy is excluded",
            "Bleeding is not controlled by endoscopy or medical therapy"
        ],
        answer: 2
    },
    {
        question: "Presence of testis in the hernia sac is typical for:",
        options: [
            "Sliding hernia",
            "Strangulated hernia",
            "Femoral hernia",
            "Congenital hernia"
        ],
        answer: 3
    },
    {
        question: "In a 24-year-old patient, the hernial sac contained a strand of omentum and testicle. What type of hernia is it?",
        options: [
            "Congenital inguinal hernia",
            "Direct inguinal hernia",
            "Indirect inguinal hernia",
            "Indirect inguinal hernia in combination with funiculocele"
        ],
        answer: 0
    },
    {
        question: "The cause of common bile duct obstruction can be all of the following except:",
        options: [
            "Common bile duct stones",
            "Hepatocellular carcinoma",
            "Enlargement of the pancreatic head indicative of pancreatic carcinoma",
            "Cholangiocarcinoma"
        ],
        answer: 1
    },
    {
        question: "If an obstruction cuts off the blood supply to the intestine, the condition is called:",
        options: [
            "Volvulus",
            "Intussusception",
            "Strangulation",
            "All of them"
        ],
        answer: 2
    },
    {
        question: "The esophagus has:",
        options: [
            "2 sphincters",
            "3 sphincters",
            "4 sphincters",
            "5 sphincters"
        ],
        answer: 0
    },
    {
        question: "Diseases of the esophagus are:",
        options: [
            "Achalasia",
            "Barrett's Esophagus",
            "Esophageal Cancer",
            "All of them"
        ],
        answer: 3
    },
    {
        question: "What serves as an inferior wall of the inguinal canal?",
        options: [
            "Transverse fascia",
            "Edge of iliac bone",
            "Gimbernat ligament",
            "Inguinal ligament"
        ],
        answer: 3
    },
    {
        question: "Arterial supply of the pancreas is from:",
        options: [
            "Pancreatic branches of the splenic artery",
            "The superior pancreaticoduodenal artery",
            "The inferior pancreaticoduodenal artery",
            "All of them"
        ],
        answer: 3
    },
    {
        question: "Risk factors for gastric cancer include all of them except:",
        options: [
            "Diet high in salt, smoked foods, low protein, low vitamins A and C",
            "H. pylori infection",
            "Female gender",
            "Tobacco use"
        ],
        answer: 2
    },
    {
        question: "What kind of hernia is characterized by the location of the testicle in the hernial sac?",
        options: [
            "Indirect inguinal",
            "Direct inguinal",
            "Littre's hernia",
            "Congenital"
        ],
        answer: 3
    },
    {
        question: "What can be recommended for an 80-year-old patient without gross somatic pathology who has frequent incarceration of inguinal-scrotal hernia?",
        options: [
            "Conservative treatment aimed at stool regulation",
            "Emergency surgery - herniotomy",
            "Elective surgery after outpatient examination",
            "Hospitalization, observation in the department of surgery"
        ],
        answer: 2
    },
    {
        question: "What method facilitates differentiation of inguinal-scrotal hernia from hydrocele?",
        options: [
            "Puncture",
            "Auscultation",
            "Emergency surgery",
            "Transillumination"
        ],
        answer: 3
    },
    {
        question: "Which infection can be the cause of peptic ulcer disease?",
        options: [
            "St. aureus",
            "H. pylori",
            "Cl. Perfringens",
            "Cl. Difficile"
        ],
        answer: 1
    },
    {
        question: "An 80-year-old patient suffers from a stroke. Acute destructive appendicitis is suspected. What kind of treatment is preferred?",
        options: [
            "Elective surgery after outpatient investigation",
            "Observation and surgery in case of peritonitis symptoms",
            "Massive doses of broad-spectrum antibiotics and surgery if ineffective",
            "Emergency surgery"
        ],
        answer: 3
    },
    {
        question: "Odynophagia is used to describe:",
        options: [
            "Pain on swallowing",
            "Difficulty with swallowing",
            "Return of esophageal contents",
            "None of them"
        ],
        answer: 0
    },
    {
        question: "Medical treatment of gastric ulcers includes all of them except:",
        options: [
            "Proton pump inhibitors",
            "Antacid therapy",
            "Antibiotics (amoxicillin or clarithromycin and metronidazole)",
            "Antibiotics (ceftriaxone, ciprofloxacin and metronidazole)"
        ],
        answer: 3
    },
    {
        question: "Aphagia is used to describe:",
        options: [
            "Pain on swallowing",
            "Difficulty with swallowing",
            "Return of esophageal contents",
            "None of them"
        ],
        answer: 3
    },
    {
        question: "Indications for choledochotomy can be:",
        options: [
            "Palpable duct stones",
            "A dilated common bile duct",
            "All of them",
            "None of them"
        ],
        answer: 2
    },
    {
        question: "A 40-year-old patient has a recurrent hernia after right inguinal hernia surgery. What is your approach?",
        options: [
            "Medical supervision, incarcerated hernia surgery",
            "Perform surgery if the hernia is enlarging",
            "Medical supervision, surgery in case of inguinal-scrotal hernia",
            "Elective surgery before complications arise or the hernia enlarges"
        ],
        answer: 3
    },
    {
        question: "Who has femoral hernias more often?",
        options: [
            "Men",
            "Women",
            "Children",
            "Teenagers"
        ],
        answer: 1
    },
    {
        question: "The two major causes of acute pancreatitis are:",
        options: [
            "Biliary calculi and alcohol abuse",
            "Trauma and infection",
            "Genetic causes and drugs",
            "Biliary calculi and drugs"
        ],
        answer: 0
    },
    {
        question: "What is the name of the hernia with strangulation of only a part of the intestinal wall?",
        options: [
            "Cloquet's hernia",
            "Richter's hernia",
            "Littre's hernia",
            "Hesselbach's hernia"
        ],
        answer: 1
    },
    {
        question: "Billroth II gastrectomy means:",
        options: [
            "Gastric resection and gastrojejunostomy",
            "Gastric resection and gastroduodenostomy",
            "Total gastrectomy and esophagoduodenostomy",
            "Total gastrectomy and esophagojejunostomy"
        ],
        answer: 0
    },
    {
        question: "What is sliding hernia?",
        options: [
            "When hernial contents move through lacunar ligament",
            "When Meckel's diverticulum comprises contents of the hernial sac",
            "When urinary bladder serves as a wall of the hernial sac",
            "When vermiform appendix comprises contents of the hernial sac"
        ],
        answer: 2
    },
    {
        question: "Billroth I gastrectomy means:",
        options: [
            "Gastric resection and gastrojejunostomy",
            "Gastric resection and gastroduodenostomy",
            "Total gastrectomy and esophagoduodenostomy",
            "Total gastrectomy and esophagojejunostomy"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let userAnswers = new Array(questions.length).fill(null);

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progress-bar");
const feedbackElement = document.getElementById("feedback");

const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

function getScore() {
    return userAnswers.reduce((total, selected, index) => {
        return total + (selected === questions[index].answer ? 1 : 0);
    }, 0);
}

function showQuestion() {
    const q = questions[currentQuestion];

    questionElement.textContent =
        `${currentQuestion + 1}. ${q.question}`;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} / ${questions.length}`;

    scoreElement.textContent = `Score: ${getScore()}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";
    feedbackElement.className = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option";
        button.textContent =
            `${String.fromCharCode(65 + index)}. ${option}`;

        if (userAnswers[currentQuestion] !== null) {
            button.disabled = true;

            if (index === q.answer) {
                button.classList.add("correct");
            }

            if (index === userAnswers[currentQuestion] &&
                index !== q.answer) {
                button.classList.add("wrong");
            }
        }

        button.addEventListener("click", () => selectAnswer(index));

        optionsElement.appendChild(button);
    });

    if (userAnswers[currentQuestion] !== null) {
        showFeedback();
    }

    prevBtn.disabled = currentQuestion === 0;

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next";
}

function selectAnswer(selectedIndex) {
    if (userAnswers[currentQuestion] !== null) return;

    userAnswers[currentQuestion] = selectedIndex;

    showQuestion();

    scoreElement.textContent = `Score: ${getScore()}`;
}

function showFeedback() {
    const correctAnswer = questions[currentQuestion].answer;
    const selectedAnswer = userAnswers[currentQuestion];

    if (selectedAnswer === correctAnswer) {
        feedbackElement.textContent = "✓ Correct Answer! Well done!";
        feedbackElement.className = "feedback-correct";
    } else {
        feedbackElement.textContent =
            `✗ Incorrect! Correct answer: ${
                questions[currentQuestion].options[correctAnswer]
            }`;

        feedbackElement.className = "feedback-wrong";
    }
}

function showResult() {
    const score = getScore();
    const percentage = Math.round((score / questions.length) * 100);

    questionNumber.textContent = "Quiz Completed";
    scoreElement.textContent = `Score: ${score}`;

    progressBar.style.width = "100%";

    questionElement.style.display = "none";
    optionsElement.style.display = "none";
    feedbackElement.style.display = "none";
    document.querySelector(".navigation").style.display = "none";

    const result = document.createElement("div");
    result.className = "result-box";

    result.innerHTML = `
        <h2>Quiz Completed!</h2>
        <p>Your Score: ${score} / ${questions.length}</p>
        <p>Percentage: ${percentage}%</p>
        <p>${percentage >= 80 ? "Excellent Work!" :
             percentage >= 50 ? "Good Job! Keep Practicing!" :
             "Keep Learning and Try Again!"}</p>
    `;

    document.querySelector(".quiz-card").appendChild(result);
}

nextBtn.addEventListener("click", () => {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentQuestion > 0) {
        currentQuestion--;
        showQuestion();
    }
});

restartBtn.addEventListener("click", () => {
    currentQuestion = 0;
    userAnswers = new Array(questions.length).fill(null);

    questionElement.style.display = "block";
    optionsElement.style.display = "flex";
    feedbackElement.style.display = "block";
    document.querySelector(".navigation").style.display = "flex";

    const oldResult = document.querySelector(".result-box");
    if (oldResult) oldResult.remove();

    showQuestion();
});

showQuestion();
