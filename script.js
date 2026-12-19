// Finale
const gubbyBackground = document.createElement("div");
gubbyBackground.className = "gubby-bg";
document.body.prepend(gubbyBackground);

const GUBBY_COUNT = 24;
const FALL_DURATION = 450;
const CONTENT_FALL_DURATION = 700;
const MIN_DISTANCE = 100;

const positions = [];

function getRandomPosition() {
    for (let attempt = 0; attempt < 2000; attempt++) {
        const x = Math.random() * 90 + 5;
        const y = Math.random() * 85 + 5;

        const px = window.innerWidth * x / 100;
        const py = window.innerHeight * y / 100;

        const farEnough = positions.every(position =>
            Math.hypot(
                px - position.x,
                py - position.y
            ) >= MIN_DISTANCE
        );

        if (farEnough) {
            positions.push({ x: px, y: py });
            return { x, y };
        }
    }

    return null;
}

// Случайный порядок
const order = Array.from(
    { length: GUBBY_COUNT },
    (_, i) => i
).sort(() => Math.random() - 0.5);

let latestDelay = 0;
let index = 0;
let wave = 0;

while (index < order.length) {
    const waveSize = Math.random() < 0.5 ? 2 : 3;

    for (let j = 0; j < waveSize && index < order.length; j++) {
        const position = getRandomPosition();

        if (!position) {
            index++;
            continue;
        }

        const gubby = document.createElement("img");
        gubby.src = "images/gubby.ico";

        const rotation = Math.random() * 180 - 90;

        const delay = wave * 500 + Math.random() * 80;

        latestDelay = Math.max(latestDelay, delay);

        gubby.style.left = `${position.x}%`;
        gubby.style.top = `${position.y}%`;
        gubby.style.setProperty("--rotation", `${rotation}deg`);
        gubby.style.animationDelay = `${delay}ms`;

        gubbyBackground.appendChild(gubby);

        index++;
    }

    wave++;
}

// Контент появляется после последней волны
document.documentElement.style.setProperty(
    "--content-delay",
    `${latestDelay + FALL_DURATION}ms`
);
