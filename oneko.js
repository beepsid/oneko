(function oneko() {
    const nekoEl = document.createElement("div");
    let nekoPosX = 32;
    let nekoPosY = 32;
    let mousePosX = 0;
    let mousePosY = 0;
    let frameCount = 0;
    let idleTime = 0;
    let idleAnimation = null;
    let idleAnimationFrame = 0;

    // 🐱 tweak speed & responsiveness
    const nekoSpeed = 14;
    const followStopDistance = 16;

    const spriteSets = {
        idle: [[-3, -3]],
        alert: [[-7, -3]],
        scratch: [[-5, 0], [-6, 0], [-7, 0]],
        tired: [[-3, -2]],
        sleeping: [[-2, 0], [-2, -1]],
        groom: [[-4, 0], [-4, -1]], // licking paw
        stretch: [[-6, -1], [-6, -2]], // stretching
        jump: [[-2, -2], [-2, -3]], // pounce/jump
        N: [[-1, -2], [-1, -3]],
        NE: [[0, -2], [0, -3]],
        E: [[-3, 0], [-3, -1]],
        SE: [[-5, -1], [-5, -2]],
        S: [[-6, -3], [-7, -2]],
        SW: [[-5, -3], [-6, -1]],
        W: [[-4, -2], [-4, -3]],
        NW: [[-1, 0], [-1, -1]],
    };

    function create() {
        nekoEl.id = "oneko";
        nekoEl.style.width = "32px";
        nekoEl.style.height = "32px";
        nekoEl.style.position = "fixed";
        nekoEl.style.backgroundImage = "url('./oneko.gif')";
        nekoEl.style.imageRendering = "pixelated";
        nekoEl.style.left = "16px";
        nekoEl.style.top = "16px";
        nekoEl.style.pointerEvents = "none";

        document.body.appendChild(nekoEl);

        document.onmousemove = (event) => {
            // if cursor jumps far = pounce
            const oldX = mousePosX;
            const oldY = mousePosY;
            mousePosX = event.clientX;
            mousePosY = event.clientY;
            const jumpDist = Math.sqrt((mousePosX-oldX)**2 + (mousePosY-oldY)**2);
            if(jumpDist > 300) {
                playJump();
            }
            idleTime = 0;
        };

        window.onekoInterval = setInterval(frame, 100);
    }

    function setSprite(name, frame) {
        if(!spriteSets[name]) return;
        const sprite = spriteSets[name][frame % spriteSets[name].length];
        nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
    }

    function resetIdleAnimation() {
        idleAnimation = null;
        idleAnimationFrame = 0;
    }

    // 🐾 New Cat Behaviors
    function playGroom() {
        idleAnimation = "groom";
        idleAnimationFrame = 0;
    }

    function playStretch() {
        idleAnimation = "stretch";
        idleAnimationFrame = 0;
    }

    function playJump() {
        idleAnimation = "jump";
        idleAnimationFrame = 0;
        console.log("🐱 Meow! (pounce!)");
    }

    function maybeMeow() {
        if(Math.random() < 0.002) { // rare random meow
            console.log("🐱 Meow~");
        }
    }

    function idle() {
        idleTime += 1;
        maybeMeow();

        // occasionally choose new idle action
        if (idleTime > 10 && Math.floor(Math.random() * 150) === 0 && idleAnimation == null) {
            idleAnimation = ["sleeping", "scratch", "groom", "stretch"][
                Math.floor(Math.random() * 4)
            ];
        }

        switch (idleAnimation) {
            case "sleeping":
                if (idleAnimationFrame < 8) {
                    setSprite("tired", 0);
                    break;
                }
                setSprite("sleeping", Math.floor(idleAnimationFrame / 4));
                if (idleAnimationFrame > 192) resetIdleAnimation();
                break;
            case "scratch":
                setSprite("scratch", idleAnimationFrame);
                if (idleAnimationFrame > 9) resetIdleAnimation();
                break;
            case "groom":
                setSprite("groom", idleAnimationFrame);
                if (idleAnimationFrame > 15) resetIdleAnimation();
                break;
            case "stretch":
                setSprite("stretch", idleAnimationFrame);
                if (idleAnimationFrame > 12) resetIdleAnimation();
                break;
            case "jump":
                setSprite("jump", idleAnimationFrame);
                if (idleAnimationFrame > 4) resetIdleAnimation();
                break;
            default:
                setSprite("idle", 0);
                return;
        }
        idleAnimationFrame += 1;
    }

    function frame() {
        frameCount += 1;
        const diffX = nekoPosX - mousePosX;
        const diffY = nekoPosY - mousePosY;
        const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

        // only idle if cat is almost touching cursor
        if (distance < nekoSpeed || distance < followStopDistance) {
            idle();
            return;
        }

        idleAnimation = null;
        idleAnimationFrame = 0;

        if (idleTime > 1) {
            setSprite("alert", 0);
            idleTime = Math.min(idleTime, 5);
            idleTime -= 1;
            return;
        }

        let direction = "";
        direction += diffY / distance > 0.5 ? "N" : "";
        direction += diffY / distance < -0.5 ? "S" : "";
        direction += diffX / distance > 0.5 ? "W" : "";
        direction += diffX / distance < -0.5 ? "E" : "";
        setSprite(direction, frameCount);

        // curiosity: sometimes circle around instead of straight line
        const curve = Math.random() < 0.02 ? 1.5 : 1.0;
        nekoPosX -= (diffX / distance) * nekoSpeed * curve;
        nekoPosY -= (diffY / distance) * nekoSpeed * curve;

        nekoEl.style.left = `${nekoPosX - 16}px`;
        nekoEl.style.top = `${nekoPosY - 16}px`;
    }

    create();
})();
