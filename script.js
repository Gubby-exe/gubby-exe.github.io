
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

for (let i = 0; i < 12; i++) {
    const gubby = document.createElement("img");

    gubby.src = "images/gubby.ico";

    const x = Math.random() * 90 + 5;
    const y = Math.random() * 85 + 5;
    const rotation = Math.random() * 180 - 90;

    gubby.style.left = `${x}%`;
    gubby.style.top = `${y}%`;
    gubby.style.setProperty("--rotation", `${rotation}deg`);

    gubbyBackground.appendChild(gubby);
}
