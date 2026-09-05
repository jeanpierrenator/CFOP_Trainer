// Extraction des données depuis "algos OLL.pdf" et "PLL.pdf"
const rubiksData = {
    oll: [
  { id: "1", algo: "F (R U R' U') F'", image: "images/oll1.png" },
  { id: "2", algo: "F (R U R' U') (R U R' U') F'", image: "images/oll2.png" },
  { id: "3", algo: "R U R' U R U' R' U R U2 R'", image: "images/oll3.png" },
  { id: "4", algo: "f (R U R' U') f'", image: "images/oll4.png" },
  { id: "5", algo: "f (R U R' U') (R U R' U') f'", image: "images/oll5.png" },
  { id: "6", algo: "f' (L' U' L U) f", image: "images/oll6.png" },
  { id: "7", algo: "F' (L' U' L U) (L' U' L U) F", image: "images/oll7.png" },
  { id: "8", algo: "[F (R U R' U') F'] U [F (R U R' U') F']", image: "images/oll8.png" },
  { id: "9", algo: "[F' (L' U' L U) F] y [F (R U R' U') F']", image: "images/oll9.png" },
  { id: "10", algo: "[f (R U R' U') f'] U [F (R U R' U') F']", image: "images/oll10.png" },
  { id: "11", algo: "[f (R U R' U') f'] U' [F (R U R' U') F']", image: "images/oll11.png" },
  { id: "12", algo: "[F (R U R' U') F'] [f (R U R' U') f']", image: "images/oll12.png" },
  { id: "13", algo: "R U2 R2 U' R2 U' R2 U2 R", image: "images/oll13.png" },
  { id: "14", algo: "(r U r') (R U R' U') (r U' r')", image: "images/oll14.png" },
  { id: "15", algo: "(l' U' l) (L' U' L U) (l' U l)", image: "images/oll15.png" },
  { id: "16", algo: "R' [F (R U R' U') F'] U R", image: "images/oll16.png" },
  { id: "17", algo: "(R U R' U') M' (U R U' r')", image: "images/oll17.png" },
  { id: "18", algo: "M U (R U R' U') M2 (U R U' r')", image: "images/oll18.png" },
  { id: "19", algo: "F (R U R' U') R F' (r U R' U') r'", image: "images/oll19.png" },
  { id: "20", algo: "(R U R' U') (R' F R F')", image: "images/oll20.png" },
  { id: "21", algo: "(r U R' U') (r' F R F')", image: "images/oll21.png" },
  { id: "22", algo: "F' (r U R' U') (r' F R)", image: "images/oll22.png" },
  { id: "23", algo: "R' U' (R' F R F') U R", image: "images/oll23.png" },
  { id: "24", algo: "(R U2 R') (R' F R F') U2 (R' F R F')", image: "images/oll24.png" },
  { id: "25", algo: "(R U2 R') (R' F R F') (R U2 R')", image: "images/oll25.png" },
  { id: "26", algo: "M U (R U R' U') M' (R' F R F')", image: "images/oll26.png" },
  { id: "27", algo: "(R' F R' F') R2 U2 y (R' F R F')", image: "images/oll27.png" },
  { id: "28", algo: "(R U R' U) (R U' R' U') (R' F R F')", image: "images/oll28.png" },
  { id: "29", algo: "(L' U' L U') (L' U L U) (L F' L' F)", image: "images/oll29.png" },
  { id: "30", algo: "(R U R' U) R d' R U' R' F'", image: "images/oll30.png" },
  { id: "31", algo: "(R U R' U) (R' F R F') U2 (R' F R F')", image: "images/oll31.png" },
  { id: "32", algo: "[F (R U R' U) F'] y' U2 (R' F R F')", image: "images/oll32.png" },
  { id: "33", algo: "r' U2 (R U R' U) r", image: "images/oll33.png" },
  { id: "34", algo: "(r U R' U) R U2 r'", image: "images/oll34.png" },
  { id: "35", algo: "(R U R' U) R U2 R'", image: "images/oll35.png" },
  { id: "36", algo: "R U2 R' U' R U' R'", image: "images/oll36.png" },
  { id: "37", algo: "[R' U2 (R U R' U) R] y [F (R U R' U') F']", image: "images/oll37.png" },
  { id: "38", algo: "[(R U R' U) R U2 R'] [F (R U R' U') F']", image: "images/oll38.png" },
  { id: "39", algo: "(r U R' U) (R U' R' U) R U2' r'", image: "images/oll39.png" },
  { id: "40", algo: "l' U' L U' L' U L U' L' U2 l", image: "images/oll40.png" },
  { id: "41", algo: "r U2 R' U' R U' r'", image: "images/oll41.png" },
  { id: "42", algo: "F R U' R' U' R U R' F'", image: "images/oll42.png" },
  { id: "43", algo: "r' U' R U' R' U2 r", image: "images/oll43.png" },
  { id: "44", algo: "M' U M U2 M' U M", image: "images/oll44.png" },
  { id: "45", algo: "(R U R2 U') (R' F) (R U) (R U') F'", image: "images/oll45.png" },
  { id: "46", algo: "F U R U' R2 F' R (U R U' R')", image: "images/oll46.png" },
  { id: "47", algo: "R' F R U R' F' R y' (R U' R')", image: "images/oll47.png" },
  { id: "48", algo: "R2 [D (R' U2) R] [D' (R' U2) R']", image: "images/oll48.png" },
  { id: "49", algo: "R' U2 R2 U R' U R U2 x' U' R' U", image: "images/oll49.png" },
  { id: "50", algo: "R U B' U' R' U R B R'", image: "images/oll50.png" },
  { id: "51", algo: "R' U' F U R U' R' F' R", image: "images/oll51.png" },
  { id: "52", algo: "R B' R' U' R U B U' R'", image: "images/oll52.png" },
  { id: "53", algo: "R' F R2 B' R2' F' R2 B R'", image: "images/oll53.png" },
  { id: "54", algo: "(R U R' U') R U' R' F' U' F (R U R')", image: "images/oll54.png" },
  { id: "55", algo: "(R2 U R' B' R) U' (R2 U R B R')", image: "images/oll55.png" },
  { id: "56", algo: "(R' U' R) y' x' (R U') (R' F) (R U R')", image: "images/oll56.png" },
  { id: "57", algo: "R U R' y R' F R U' R' F' R", image: "images/oll57.png" }
    ],
    pll: [
        { id: "Ua", algo: "M2 U M U2 M' U M2", image: "images/pll_ua.png" },
        { id: "Ub", algo: "M2 U' M U2 M' U' M2", image: "images/pll_ub.png" },
        { id: "H", algo: "M2 U' M2 U2 M2 U' M2", image: "images/pll_h.png" },
        { id: "Z", algo: "M2 U' M2 U' M' U2 M2 U2 M'", image: "images/pll_z.png" },
        { id: "Aa", algo: "x R' U R' D2 R U' R' D2 R2 x'", image: "images/pll_aa.png" },
        { id: "Ab", algo: "R U' R D2 R' U R D2 R2", image: "images/pll_ab.png" },
        { id: "E", algo: "x R U' R' D R U R' u2 R' U R D R' U' R", image: "images/pll_e.png" },
        { id: "Jb", algo: "R U R' F' R U R' U' R' F R2 U' R' U'", image: "images/pll_jb.png" },
        { id: "Ja", algo: "R' U L' U2 R U' R' U2 R L U'", image: "images/pll_ja.png" },
        { id: "Rb", algo: "R' U2 R U2 R' F R U R' U' R' F' R2 U'", image: "images/pll_rb.png" },
        { id: "Ra", algo: "R U2 R' U2 R B' R' U' R U R B R2 U", image: "images/pll_ra.png" },
        { id: "Ga", algo: "R2 U R U R' y' R2 u' R U' R' U R' u R2", image: "images/pll_ga.png" },
        { id: "Gb", algo: "R' U' R y R2 u R' U R U' R u' R2", image: "images/pll_gb.png" },
        { id: "Gc", algo: "R2 u' R U' R U R' u R2 y R U' R'", image: "images/pll_gc.png" },
        { id: "Gd", algo: "R U R' U' D R2 U' R U' R' U R' U R2 D'", image: "images/pll_gd.png" },
        { id: "T", algo: "R U R' U' R' F R2 U' R' U' R U R' F'", image: "images/pll_t.png" },
        { id: "Y", algo: "F R U' R' U' R U R' F' R U R' U' R' F R F'", image: "images/pll_y.png" },
        { id: "V", algo: "R' U R' d' R' F' R2 U' R' U R' F R F", image: "images/pll_v.png" },
        { id: "F", algo: "R' U2 R' d' R' F' R2 U' R' U R' F R U' F", image: "images/pll_f.png" },
        { id: "Na", algo: "R' U L' U2 R U' L R' U L' U2 R U' L U'", image: "images/pll_na.png" },
        { id: "Nb", algo: "L U' R U2 L' U R' L U' R U2 L' U R' U", image: "images/pll_nb.png" }
    ]
};

// Variables globales
let activeCategory = ''; 
let activeQuizData = [];
let currentQuestion = null;
let currentMode = '';
let userAlgoInput = [];
let targetAlgoArray = [];

const notations = ["R", "R'", "R2", "L", "L'", "L2", "U", "U'", "U2", "D", "D'", "D2", "F", "F'", "F2", "B", "B'", "B2", "r", "r'", "r2", "M", "M'", "M2", "x", "x'", "y", "y'"];

function selectCategory(category) {
    activeCategory = category;
    activeQuizData = rubiksData[category];
    
    document.getElementById('current-training-title').innerText = category === 'oll' ? "Mode: OLL" : "Mode: PLL";
    document.getElementById('current-training-title').classList.remove('hidden');
    
    // Affiche ou masque le bouton "OLL Simplifié" selon si on est dans OLL ou PLL
    const btnOllSimple = document.getElementById('btn-oll-simple');
    if (category === 'oll') {
        btnOllSimple.classList.remove('hidden');
    } else {
        btnOllSimple.classList.add('hidden');
    }

    document.getElementById('category-menu').classList.add('hidden');
    document.getElementById('mode-menu').classList.remove('hidden');
}

function resetMenu() {
    document.getElementById('quiz-area').classList.add('hidden');
    document.getElementById('revision-area').classList.add('hidden'); 
    document.getElementById('mode-menu').classList.add('hidden');
    document.getElementById('current-training-title').classList.add('hidden');
    document.getElementById('category-menu').classList.remove('hidden');
    activeCategory = '';
}

// Mode Révision
function startRevision() {
    document.getElementById('mode-menu').classList.add('hidden');
    document.getElementById('revision-area').classList.remove('hidden');
    
    const listContainer = document.getElementById('revision-list');
    listContainer.innerHTML = ""; 
    
    let prefix = activeCategory === 'oll' ? 'OLL ' : 'PLL ';
    
    activeQuizData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'algo-card';
        
        card.innerHTML = `
            <img src="${item.image}" alt="${prefix}${item.id}">
            <h4>${prefix}${item.id}</h4>
            <p>${item.algo}</p>
        `;
        listContainer.appendChild(card);
    });
}

function startQuiz(mode) {
    document.getElementById('mode-menu').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    currentMode = mode;
    nextQuestion();
}

// NOUVEAU : Mode OLL Simplifié (restreint aux 7 cas de la croix)
function startOllSimple() {
    const simpleIds = ["3", "13", "21", "22", "35", "36", "48"];
    // On filtre la liste globale des OLL pour ne garder que ces 7 cas
    activeQuizData = rubiksData.oll.filter(item => simpleIds.includes(item.id));
    
    document.getElementById('mode-menu').classList.add('hidden');
    document.getElementById('quiz-area').classList.remove('hidden');
    
    // Par défaut, on lance le mode exécution d'algorithme (ou reconnaissance au choix)
    currentMode = 'execution';
    nextQuestion();
}

function nextQuestion() {
    document.getElementById('feedback').innerText = "";
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('user-sequence').innerText = "";
    userAlgoInput = [];
    
    currentQuestion = activeQuizData[Math.floor(Math.random() * activeQuizData.length)];
    document.getElementById('question-image').src = currentQuestion.image;
    
    if (currentMode === 'reconnaissance') {
        document.getElementById('mode-reconnaissance').classList.remove('hidden');
        document.getElementById('mode-execution').classList.add('hidden');
        document.getElementById('question-title').innerText = "Quel est ce cas ?";
        document.getElementById('answer-input').value = "";
        document.getElementById('answer-input').focus();
    } else {
        document.getElementById('mode-reconnaissance').classList.add('hidden');
        document.getElementById('mode-execution').classList.remove('hidden');
        
        let prefix = activeCategory === 'oll' ? 'OLL ' : 'PLL ';
        document.getElementById('question-title').innerText = `Exécute l'algorithme : ${prefix}${currentQuestion.id}`;
        
        let rawAlgo = currentQuestion.algo.replace(/[\(\)\[\]]/g, ''); 
        targetAlgoArray = rawAlgo.split(' ').filter(val => val !== '');
        
        buildKeyboard();
    }
}

function checkReconnaissance() {
    const userAnswer = document.getElementById('answer-input').value.trim().toLowerCase();
    const expectedAnswer = currentQuestion.id.toLowerCase(); 

    if (userAnswer === expectedAnswer) {
        showFeedback("Correct !", "green");
    } else {
        showFeedback(`Faux. C'était : ${currentQuestion.id}`, "red");
    }
}

document.getElementById("answer-input").addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    checkReconnaissance();
  }
});

function buildKeyboard() {
    const keyboard = document.getElementById('notation-keyboard');
    keyboard.innerHTML = "";
    notations.forEach(note => {
        let btn = document.createElement('button');
        btn.className = "btn-notation";
        btn.innerText = note;
        btn.onclick = () => handleNotationClick(note);
        keyboard.appendChild(btn);
    });
}

function handleNotationClick(note) {
    userAlgoInput.push(note);
    document.getElementById('user-sequence').innerText = userAlgoInput.join(' ');

    let currentIndex = userAlgoInput.length - 1;
    
    if (userAlgoInput[currentIndex] !== targetAlgoArray[currentIndex]) {
        showFeedback(`Erreur ! La bonne séquence était :\n${currentQuestion.algo}`, "red");
        document.getElementById('notation-keyboard').innerHTML = ""; 
    } else if (userAlgoInput.length === targetAlgoArray.length) {
        showFeedback("Parfait !", "green");
        document.getElementById('notation-keyboard').innerHTML = "";
    }
}

function showFeedback(text, color) {
    const feedbackEl = document.getElementById('feedback');
    feedbackEl.innerText = text;
    feedbackEl.style.color = color;
    document.getElementById('next-btn').classList.remove('hidden');
}