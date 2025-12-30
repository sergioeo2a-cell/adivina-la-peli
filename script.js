/******************************************************
 * ADIVINA LA IMAGEN – SCRIPT PRINCIPAL
 ******************************************************/

/* ======================================================
   1. CONFIGURACIÓN DEL JUEGO
   ====================================================== */

const gameInstances = [
  {
    mainImage: "images/img (3).jpg",
    altImage: "images/img (3) - copia.jpg",
    options: ["Looper", "Código Fuente", "El Origen", "Matrix"],
    correctIndex: 2,
    hint: "...plantar una idea en la mente de una persona."
  },
  {
    mainImage: "images/img (4).jpg",
    altImage: "images/img (4) - copia.jpg",
    options: ["Pequeños Detalles", "Drive", "Colateral", "Primicia Mortal"],
    correctIndex: 1,
    hint: "...trabaja como doble de cine de día y como chofer de atracos por la noche."
  },
  {
    mainImage: "images/img (5).jpg",
    altImage: "images/img (5) - copia.jpg",
    options: ["Capitán América: El Primer Vengador", "La Mujer Maravilla", "Iron Man", "Thor"],
    correctIndex: 0,
    hint: "...quiere ser soldado y luchar por su país, pero siempre es rechazado."
  },
  {
    mainImage: "images/img (6).jpg",
    altImage: "images/img (6) - copia.jpg",
    options: ["Interestelar", "Tenet", "Solaris", "La Llegada"],
    correctIndex: 0,
    hint: "...encontrar un nuevo planeta habitable y salvar a la humanidad."
  },
  {
    mainImage: "images/img (7).jpg",
    altImage: "images/img (7) - copia.jpg",
    options: ["Cuestión de Tiempo", "Los Agentes del Destino", "Medianoche en París", "La Casa del Lago"],
    correctIndex: 3,
    hint: "...Una doctora solitaria se enamora de un arquitecto, a través de la correspondencia-"
  },
  {
    mainImage: "images/img (8).jpg",
    altImage: "images/img (8) - copia.jpg",
    options: ["Guardianes de la Galaxia", "The Avengers: Los Vengadores", "X-Men", "Los 4 Fantásticos: Primeros Pasos"],
    correctIndex: 3,
    hint: "...defender la Tierra de un voraz dios espacial..."
  },
  {
    mainImage: "images/img (9).jpg",
    altImage: "images/img (9) - copia.jpg",
    options: ["Euroviaje Censurado", "Super Cool", "American Pie: El Reencuentro", "Son Como Niños 2"],
    correctIndex: 2,
    hint: "...un grupo de amigos regresa a East Great Falls para una reunión de ex alumnos de la secundaria."
  },
  {
    mainImage: "images/img (10).jpg",
    altImage: "images/img (10) - copia.jpg",
    options: ["Duna", "Flash Gordon", "Guardianes de la Galaxia", "Star Wars IV: Una Nueva Esperanza"],
    correctIndex: 3,
    hint: "...llevando los planos secretos de la Estrella de la Muerte..."
  },
  {
    mainImage: "images/img (11).jpg",
    altImage: "images/img (11) - copia.jpg",
    options: ["Trainspotting", "Réquiem Por un Sueño", "La Naranja Mecánica", "Kids, Vidas Perdidas"],
    correctIndex: 0,
    hint: "...un joven escocés, y sus amigos son adictos a la heroína."
  },
  {
    mainImage: "images/img (12).jpg",
    altImage: "images/img (12) - copia.jpg",
    options: ["Batman: El Caballero de la Noche", "El Silencio de los Inocentes", "Batman Inicia", "Joker"],
    correctIndex: 0,
    hint: "...aparece un nuevo criminal en la ciudad, que desencadena el caos..."
  },
  {
    mainImage: "images/img (13).jpg",
    altImage: "images/img (13) - copia.jpg",
    options: ["Donnie Darko", "El Club de la Pelea", "Memento", "El Maquinista"],
    correctIndex: 2,
    hint: "...un investigador de una agencia de seguros cuya memoria está irreversiblemente dañada."
  },
  {
    mainImage: "images/img (14).jpg",
    altImage: "images/img (14) - copia.jpg",
    options: ["La vigilante del futuro, Ghost in the Shell", "El Vengador del Futuro", "Minority Report: Sentencia Previa", "Blade Runner"],
    correctIndex: 3,
    hint: "...un policía debe encontrar y eliminar a los replicantes rebeldes."
  },
  {
    mainImage: "images/img (15).jpg",
    altImage: "images/img (15) - copia.jpg",
    options: ["La La Land", "Whiplash Música y Obsesión", "Empezar otra vez", "Nace Una Estrella"],
    correctIndex: 0,
    hint: "...dos jóvenes que quieren abrirse camino en el mundo de Hollywood."
  },
  {
    mainImage: "images/img (16).jpg",
    altImage: "images/img (16) - copia.jpg",
    options: ["Alucinaciones del Pasado", "Seven", "La Isla Siniestra", "La Ultima Puerta"],
    correctIndex: 2,
    hint: "Dos agentes son enviados a una remota isla para investigar la desaparición de una peligrosa asesina."
  },
  {
    mainImage: "images/img (17).jpg",
    altImage: "images/img (17) - copia.jpg",
    options: ["Antes del Amanecer", "Perdidos en Tokio", "Ella", "Triste San Valentín"],
    correctIndex: 1,
    hint: "Un actor conoce a la joven esposa de un fotógrafo de famosos."
  },
  {
    mainImage: "images/img (18).jpg",
    altImage: "images/img (18) - copia.jpg",
    options: ["Apolo 13", "Gravedad", "Misión Rescate", "Ad Astra"],
    correctIndex: 1,
    hint: "Una caminata espacial de rutina se convierte en un desastre."
  },
  {
    mainImage: "images/img (19).jpg",
    altImage: "images/img (19) - copia.jpg",
    options: ["El Juego", "Bajos Instintos", "Perdida", "La Chica del Dragón Tatuado"],
    correctIndex: 2,
    hint: "Un hombre se convierte en sospechoso de la desaparición de su esposa."
  }
];

/* ======================================================
   2. FRASES
   ====================================================== */

const successPhrases = [
  "Muy bien", "Excelente", "Vamos muy bien", "Seguí así",
  "Gran jugada", "Perfecto", "Impecable", "Buen ojo",
  "Estás afilado", "Increíble", "Gran racha", "Nivel experto"
];

const failPhrases = [
  "No era esa",
  "Casi, estuviste cerca",
  "No pasa nada, seguí intentando",
  "La próxima sale",
  "Todavía hay juego"
];

/* ======================================================
   3. ESTADO DEL JUEGO
   ====================================================== */

let currentIndex = 0;
let score = 0;
let lives = 3;
let streak = 0;
let bestStreak = 0;
let startTime = 0;
let hintUsed = false;
let answered = false;
let fiftyUsed = false; // ayuda 50/50 usada
let tutorialShown = false;



// Audio
let soundCorrect;
let soundWrong;
let soundTick;

// Timer
let timerInterval = null;
let timeLeft = 20;
let timerStart = 0;
let rafId = null;

/* ======================================================
   4. DOM
   ====================================================== */

const startScreen = document.getElementById("start-screen");
const gameScreen  = document.getElementById("game-screen");
const endScreen   = document.getElementById("end-screen");

const gameImage   = document.getElementById("game-image");
const optionsBox  = document.getElementById("options");

const scoreBox    = document.getElementById("score");
const livesBox    = document.getElementById("lives");
const streakBox   = document.getElementById("streakCount");

const progressBar = document.getElementById("progress-bar");

const startBtn    = document.getElementById("startBtn");
const nextBtn     = document.getElementById("nextBtn");
const hintBtn     = document.getElementById("hintBtn");
const fiftyBtn = document.getElementById("fiftyBtn");

const shareBtn    = document.getElementById("shareBtn");
const restartBtn  = document.getElementById("restartBtn");

const feedback = document.getElementById("feedback");
const timerBox = document.getElementById("timer");

const TOTAL_TIME = 20;
const circle = timerBox.querySelector(".progress-ring__circle");
const CIRCLE_LENGTH = circle.getTotalLength();
circle.style.strokeDasharray = CIRCLE_LENGTH;
circle.style.strokeDashoffset = 0;

/* ======================================================
   5. START GAME (FUNCIÓN CLAVE)
   ====================================================== */

function startGame() {
  stopTimer();

  currentIndex = 0;
  score = 0;
  lives = 3;
  streak = 0;
  bestStreak = 0;
  hintUsed = false;
  answered = false;
  fiftyUsed = false;


  scoreBox.textContent = `SCORE: ${score}`;
  livesBox.textContent = "❤️".repeat(lives);
  streakBox.textContent = streak;

  startScreen.classList.remove("active");
  endScreen.classList.remove("active");
  gameScreen.classList.add("active");

  startTime = Date.now();
  loadInstance();
  showMicroTutorial();

}

/* ======================================================
   6. BOTÓN START
   ====================================================== */

startBtn.addEventListener("click", () => {
  if (!soundCorrect) {
    soundCorrect = new Audio("sounds/correct.mp3");
    soundWrong   = new Audio("sounds/wrong.mp3");
    soundTick    = new Audio("sounds/tick.mp3");
    soundTick.volume = 0.3;

    soundCorrect.volume = 0;
    soundWrong.volume = 0;

    soundCorrect.play().then(() => {
      soundCorrect.pause();
      soundCorrect.currentTime = 0;
      soundCorrect.volume = 0.6;
    });

    soundWrong.play().then(() => {
      soundWrong.pause();
      soundWrong.currentTime = 0;
      soundWrong.volume = 0.2;
    });
  }
  goFullscreen();
  startGame();
});

/* ======================================================
   7. CARGAR INSTANCIA
   ====================================================== */

function loadInstance() {
  const instance = gameInstances[currentIndex];
  hintUsed = false;
  answered = false;
  fiftyUsed = false;


gameImage.classList.remove("visible");
gameImage.style.filter = "blur(40px)";
gameImage.style.transform = "scale(0.5)";


setTimeout(() => {
  gameImage.src = instance.mainImage;
  gameImage.classList.add("visible");
}, 200);


  nextBtn.classList.add("hidden");
  optionsBox.innerHTML = "";

instance.options.forEach((text, index) => {
  const btn = document.createElement("button");
  btn.className = "btn option";
  btn.textContent = text;

  btn.dataset.index = index; // 🔴 LÍNEA CLAVE (NO EXISTÍA)

  btn.addEventListener("click", () => handleAnswer(index, btn));
  optionsBox.appendChild(btn);
});


  progressBar.style.width =
  (currentIndex / gameInstances.length) * 100 + "%";

progressBar.classList.remove("advance"); // reset
void progressBar.offsetWidth;            // fuerza reflow (CLAVE)
progressBar.classList.add("advance");


  startTimer();
}

function updateImageBlur() {
  if (answered) return;

  // progreso normalizado (1 → 0)
  const t = timeLeft / TOTAL_TIME;

  // curva perceptiva (rápido al inicio)
  const eased = Math.pow(t, 1.6);

  const blurValue = 14 * eased;          // 14px → 0
  const scaleValue = 1 - (0.08 * eased); // 0.92 → 1

  gameImage.style.filter = `blur(${blurValue}px)`;
  gameImage.style.transform = `scale(${scaleValue})`;
}



/* ======================================================
   8. TIMER
   ====================================================== */

function startTimer() {
  stopTimer();
  timeLeft = TOTAL_TIME;
  timerStart = performance.now();
  updateTimerUI();
  animateCircle();
  animateImageBlur();


  timerInterval = setInterval(() => {
    timeLeft--;

    if (soundTick && timeLeft <= 5 && timeLeft > 0) {
      soundTick.currentTime = 0;
      soundTick.play();
    }

    updateTimerUI();
    updateImageBlur();


    if (timeLeft <= 0) {
      stopTimer();
      triggerTimeoutFail();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  if (rafId) cancelAnimationFrame(rafId);
}

function updateTimerUI() {
  timerBox.querySelector(".time").textContent = timeLeft;
}

function animateCircle() {
  const elapsed = (performance.now() - timerStart) / 1000;
  const progress = Math.max(0, 1 - elapsed / TOTAL_TIME);
  circle.style.strokeDashoffset = CIRCLE_LENGTH * (1 - progress);

  if (progress > 0 && !answered) {
    rafId = requestAnimationFrame(animateCircle);
  }
}

function animateImageBlur() {
  if (answered) return;

  const elapsed = (performance.now() - timerStart) / 1000;
  const progress = Math.min(1, elapsed / TOTAL_TIME);

  // curva perceptiva
  const eased = Math.pow(progress, 0.8);

  const blurValue = 6 * (1 - eased);
  const scaleValue = 0.92 + (0.08 * eased); // 0.92 → 1

  gameImage.style.filter = `blur(${blurValue}px)`;
  gameImage.style.transform = `scale(${scaleValue})`;

  if (progress < 1 && !answered) {
    requestAnimationFrame(animateImageBlur);
  }
}


/* ======================================================
   9. RESPUESTA
   ====================================================== */

function flashFooter() {
  const footer = document.querySelector(".hud-footer");
  if (!footer) return;

  footer.classList.remove("flash");
  void footer.offsetWidth; // fuerza reflow
  footer.classList.add("flash");
}

function handleAnswer(selectedIndex, selectedButton) {
  if (answered) return;

  stopTimer();
  answered = true;

  gameImage.style.filter = "blur(0px)";
  gameImage.style.transform = "scale(1)";

  const instance = gameInstances[currentIndex];
  const buttons = document.querySelectorAll(".option");
  buttons.forEach(btn => btn.disabled = true);

  if (selectedIndex === instance.correctIndex) {
    selectedButton.classList.add("correct");

const basePoints = timeLeft;

let multiplier = 1;

if (hintUsed) multiplier -= 0.25;   // –40%
if (fiftyUsed) multiplier -= 0.25;  // –30%

const finalPoints = Math.max(0, Math.floor(basePoints * multiplier));


    score += finalPoints;
    showScoreFloat(finalPoints);

if (hintUsed) {
  showHintPenalty();
}

if (fiftyUsed) {
  showFiftyPenalty();
}


    streak++;
    bestStreak = Math.max(bestStreak, streak);

    flashFooter(); // ✨ RESTAURA EL GLOW DEL FOOTER
    soundCorrect.play();
    showFeedback(
      successPhrases[(streak - 1) % successPhrases.length],
      "correct"
    );
  } else {
  selectedButton.classList.add("incorrect");
  buttons[instance.correctIndex].classList.add("correct");

  // 🔻 penalización de puntaje
  score = Math.max(0, score - 5);

  lives = Math.max(0, lives - 1);

  streak = 0;
  soundWrong.play();

  showFeedback(
    "–5 pts",
    "incorrect"
  );
}


  scoreBox.textContent = `SCORE: ${score}`;
  livesBox.textContent = "❤️".repeat(lives);
  streakBox.textContent = streak;

if (lives === 0) {
  setTimeout(endGame, 800);
  return;
}

  setTimeout(() => {
    gameImage.src = instance.altImage;
    nextBtn.classList.remove("hidden");
  }, 800);
}

/* ======================================================
   10. TIMEOUT FAIL
   ====================================================== */

function triggerTimeoutFail() {
  if (answered) return;
  answered = true;
  gameImage.style.filter = "blur(0px)";
  gameImage.style.transform = "scale(1)";



  const instance = gameInstances[currentIndex];
  const buttons = document.querySelectorAll(".option");
  buttons.forEach(btn => btn.disabled = true);
  buttons[instance.correctIndex].classList.add("correct");

  // 🔻 penalización por no responder
  score = Math.max(0, score - 5);

  lives = Math.max(0, lives - 1);

  streak = 0;
  soundWrong.play();

  scoreBox.textContent = `SCORE: ${score}`;
  livesBox.textContent = "❤️".repeat(lives);
  streakBox.textContent = streak;

if (lives === 0) {
  setTimeout(endGame, 800);
  return;
}


  setTimeout(() => {
    gameImage.src = instance.altImage;
    nextBtn.classList.remove("hidden");
  }, 800);
}

/* ======================================================
   11. PISTA y 50/50
   ====================================================== */

hintBtn.addEventListener("click", () => {
  if (hintUsed || answered) return;

  hintUsed = true;

  showFeedback(gameInstances[currentIndex].hint, "hint", 6000);
});

fiftyBtn.addEventListener("click", () => {
  if (fiftyUsed || answered) return;

  fiftyUsed = true;

  const instance = gameInstances[currentIndex];
  const buttons = Array.from(document.querySelectorAll(".option"));

  // 🔴 ahora usamos el índice real de cada botón
  const wrongButtons = buttons.filter(btn => {
    return Number(btn.dataset.index) !== instance.correctIndex;
  });

  // mezclar
  wrongButtons.sort(() => Math.random() - 0.5);

  // tomar solo 2
  const toRemove = wrongButtons.slice(0, 2);

  // ocultarlas
  toRemove.forEach(btn => {
    btn.disabled = true;
    btn.classList.add("removed");
  });

  showFeedback("2 opciones eliminadas", "hint", 2500);
});

function showFiftyPenalty() {
  const penalty = document.createElement("div");

  // 👉 si NO se usó la pista, usamos posición de pista
  if (!hintUsed) {
    penalty.className = "hint-penalty fifty-used fifty-as-hint";
  } else {
    penalty.className = "hint-penalty fifty-used";
  }

  penalty.textContent = "50/50 usado (–25%)";

  const wrapper = document.querySelector(".image-wrapper");
  wrapper.appendChild(penalty);

  setTimeout(() => {
    penalty.remove();
  }, 3600);
}



/* ======================================================
   12. SIGUIENTE
   ====================================================== */

nextBtn.addEventListener("click", () => {
  hintUsed = false; // 🔹 reset de pista para la nueva ronda

  currentIndex++;

  if (currentIndex >= gameInstances.length || lives <= 0) {
    endGame();
  } else {
    loadInstance();
  }
});


/* ======================================================
   13. FIN
   ====================================================== */

function endGame() {
  stopTimer();

  gameScreen.classList.remove("active");
  endScreen.classList.add("active");

  // ⏱ TIEMPO TOTAL JUGADO (CORREGIDO)
  const totalSeconds = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  // 📊 RESULTADOS
  document.getElementById("finalScoreBig").textContent = score;
  document.getElementById("stat-time").textContent = `${minutes}:${seconds}`;
  document.getElementById("finalStreak").textContent = bestStreak;
  document.getElementById("finalLives").textContent = lives;

  // 🏆 MENSAJE DINÁMICO
  const performance = score / gameInstances.length;
  let message = "🙂 ¡Gracias por jugar!";

  if (performance >= 0.8) message = "🔥 ¡Excelente desempeño!";
  else if (performance >= 0.5) message = "💪 ¡Muy buen juego!";

  document.getElementById("endMessage").textContent = message;

  // 🎉 CONFETTI SI APLICA
  if (performance >= 0.8) {
    endScreen.classList.add("victory");
    launchConfetti();
  } else {
    endScreen.classList.remove("victory");
  }
}
/* ======================================================
   14. RESTART
   ====================================================== */

restartBtn.addEventListener("click", () => {
  startGame();
});

function showScoreFloat(points) {
  const float = document.createElement("div");
  float.className = "score-float";
  float.textContent = `+${points} pts`;
  float.textContent = points > 0 ? `+${points} pts` : `${points} pts`;
  float.style.color = points > 0 ? "#00ff88" : "#ff4b4b";

  const wrapper = document.querySelector(".image-wrapper");
  wrapper.appendChild(float);

  setTimeout(() => {
    float.remove();
  }, 3000);
}

function showHintPenalty() {
  const penalty = document.createElement("div");
  penalty.className = "hint-penalty hint-used";
  penalty.textContent = "Pista usada (–25%)";

  const wrapper = document.querySelector(".image-wrapper");
  wrapper.appendChild(penalty);

  setTimeout(() => {
    penalty.remove();
  }, 3600);
}


/* ======================================================
   15. FEEDBACK
   ====================================================== */

function showFeedback(text, type, duration = 2000) {
  feedback.textContent = text;
  feedback.className = "";
  feedback.classList.add("show", type);

  setTimeout(() => {
    feedback.classList.remove("show");
  }, duration);
}

function showMicroTutorial() {
  if (tutorialShown) return;

  showFeedback(
    "💡 La imagen se va aclarando con el tiempo.\nEsperá unos segundos para ver mejor.",
    "hint",
    5000
  );

  tutorialShown = true;
}


/* ======================================================
   16. SHARE
   ====================================================== */

shareBtn.addEventListener("click", () => {
  const text = `🎮 Adivina la película\n🏆 Score: ${score}\n¿Podés superarme?`;
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
});

function goFullscreen() {
  const el = document.documentElement;

  if (el.requestFullscreen) {
    el.requestFullscreen();
  } else if (el.webkitRequestFullscreen) {
    el.webkitRequestFullscreen();
  }
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js");
  });
}

document.addEventListener("contextmenu", e => e.preventDefault());
