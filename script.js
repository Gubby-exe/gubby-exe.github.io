
const gubbySound = new Audio("meme/gubby2.mp3");

gubbySound.volume = 1;

document.addEventListener("click", () => {
    gubbySound.currentTime = 0;

    gubbySound.play().catch(error => {
        console.log("Не удалось включить звук:", error);
    });
});

// RANDOM GUBBY BACKGROUND
const gubbyBackground = document.createElement("div");
gubbyBackground.className = "gubby-bg";
document.body.prepend(gubbyBackground);

const GUBBY_COUNT = 24;
const FALL_DURATION = 750;

const MIN_DISTANCE = Math.hypot(
    window.innerWidth,
    window.innerHeight
) * 0.03;

const positions = [];

function getRandomPosition() {
    for (let attempt = 0; attempt < 1000; attempt++) {
        const x = Math.random() * 90 + 5;
        const y = Math.random() * 85 + 5;

        const px = window.innerWidth * x / 100;
        const py = window.innerHeight * y / 100;

        const farEnough = positions.every(position =>
            Math.hypot(px - position.x, py - position.y) >= MIN_DISTANCE
        );

        if (farEnough) {
            positions.push({ x: px, y: py });
            return { x, y };
        }
    }

    return null;
}

// Случайный порядок падения
const order = Array.from(
    { length: GUBBY_COUNT },
    (_, i) => i
).sort(() => Math.random() - 0.5);

let latestDelay = 0;

order.forEach((_, index) => {
    const position = getRandomPosition();
    if (!position) return;

    const gubby = document.createElement("img");
    gubby.src = "images/gubby.ico";

    const rotation = Math.random() * 180 - 90;

    // Индивидуальная задержка для каждого габби
    const delay = index * 350 + Math.random() * 100;

    latestDelay = Math.max(latestDelay, delay);

    gubby.style.left = `${position.x}%`;
    gubby.style.top = `${position.y}%`;
    gubby.style.setProperty("--rotation", `${rotation}deg`);
    gubby.style.animationDelay = `${delay}ms`;

    gubbyBackground.appendChild(gubby);
});

// Контент появляется после последнего падения
document.documentElement.style.setProperty(
    "--content-delay",
    `${latestDelay + FALL_DURATION}ms`
);
