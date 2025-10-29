let x = 200;
let y = 150;
let r = 30;      
let score = 0;
let startTime = 0;
let gameOver = false;
let pausa = false;
let dificil = false;


function setup() {
    noStroke();

    const contenedor = document.getElementById("contenedor");
    const lienzo = createCanvas(700, 400);
    textFont('Montserrat');
    lienzo.parent("contenedor");

    moveCircle();          // coloca el círculo inicial
    startTime = millis();  // inicia el cronómetro
}

function draw() {
    if (pausa) {
        background(159, 245, 238);
        textSize(24);
        fill(50);
        text("PAUSA (P para seguir)", 120, height / 2);
        textSize(18);
        text(dificil ? "Modo: DIFÍCIL (H)" : "Modo: NORMAL (H)", 10, 68);
        return;
    }

    background('#f99bfb');

    let t = timeLeft();
    if (t === 0) gameOver = true;

    textSize(18);
    fill(0);
    text("Tiempo: " + nf(t, 2), 10, 48);
    text("Puntos: " + score, 10, 24);

    if (!gameOver) {
        fill('#156a97ff');
        circle(x, y, r * 2);
    } else {
        fill(0, 0, 0, 180); // fondo negro semi-transparente
        rectMode(CENTER);
        rect(width/2, height/2, 400, 200, 15);

        textAlign(CENTER, CENTER);
        fill('#f99bfb'); // rosa para título
        textSize(28);
        text("¡FIN!", width/2, height/2 - 40);

        fill('#ffffff'); // blanco para puntuación
        textSize(20);
        text("Puntos: " + score, width/2, height/2);

        textSize(16);
        text("Pulsa R para reiniciar\nPulsa H para cambiar dificultad", width/2, height/2 + 50);
    
    }
}

//MOVER CIRCULO
function moveCircle() {
    x = random(r, width - r);
    y = random(r, height - r);
}

//DETECTAR CLICKS
function mousePressed() {
    if (gameOver) return;

    let d = dist(mouseX, mouseY, x, y);
    if (d < r) {
        r = max(10, r - 2);  // reduce tamaño mínimo a 10
        moveCircle();
        score++;
    }
}

//TIEMPO RESTANTE
function timeLeft() {
    let total = dificil ? 20 : 30;
    let elapsed = int((millis() - startTime) / 1000);
    return max(0, total - elapsed);
}

//TECLAS
function keyPressed() {
    if (key === 'R' || key === 'r') {
        r = 30;
        score = 0;
        gameOver = false;
        startTime = millis();
        moveCircle();
    }

    if (key === 'P' || key === 'p') {
        pausa = !pausa;
    }

    if (key === 'H' || key === 'h') {
        dificil = !dificil;
        startTime = millis(); // reinicia tiempo al cambiar dificultad
    }
}