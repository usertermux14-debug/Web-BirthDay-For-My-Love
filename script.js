const cover = document.getElementById("cover");
const startBtn = document.getElementById("startBtn");

const pages = document.querySelectorAll(".page");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const pageIndicator = document.getElementById("pageIndicator");

const bgMusic = document.getElementById("bgMusic");
const pageSound = document.getElementById("pageSound");

const giftBtn = document.getElementById("giftBtn");
const fireworksCanvas =
    document.getElementById("fireworksCanvas");


/* =========================================================
   GLOBAL STATE
========================================================= */

let currentPage = 0;
let bookOpened = false;

let pageDirection = "next";

let giftAnimating = false;

let typewriterStarted = false;

let fireworksParticles = [];
let fireworksRunning = false;

let fireworksCtx = null;


/* =========================================================
   NEXT PAGE LOCK
   NEXT DIKUNCI 3 DETIK
   PREVIOUS TIDAK DIKUNCI
========================================================= */

const NEXT_LOCK_TIME = 3000;

let nextLocked = false;
let nextLockTimer = null;


/* =========================================================
   LOCK / UNLOCK NEXT BUTTON
========================================================= */

function lockNextButton() {

    nextLocked = true;

    if (nextBtn) {

        nextBtn.disabled = true;

        nextBtn.classList.add("locked");

        nextBtn.style.pointerEvents = "none";

        nextBtn.style.opacity = "0.45";

    }


    /* Hapus timer sebelumnya jika ada */

    if (nextLockTimer) {

        clearTimeout(nextLockTimer);

    }


    /* Buka kembali setelah 3 detik */

    nextLockTimer = setTimeout(
        function () {

            unlockNextButton();

        },
        NEXT_LOCK_TIME
    );

}


function unlockNextButton() {

    nextLocked = false;

    if (nextBtn) {

        nextBtn.disabled = false;

        nextBtn.classList.remove("locked");

        nextBtn.style.pointerEvents = "";

        nextBtn.style.opacity = "";

    }


    nextLockTimer = null;

}


/* =========================================================
   OPEN BOOK
========================================================= */

if (startBtn) {

    startBtn.addEventListener("click", function () {

        if (cover) {

            cover.classList.add("open");

        }

        bookOpened = true;

        unlockNextButton();

        currentPage = 0;

        pageDirection = "next";

        updatePage();


        /* Musik */

        if (bgMusic) {

            bgMusic.volume = 0.35;

            bgMusic.play().catch(() => {

                console.log(
                    "Music menunggu interaksi pengguna."
                );

            });

        }

    });

}


/* =========================================================
   PAGE SYSTEM
========================================================= */

function updatePage() {

    pages.forEach((page, index) => {

        page.classList.remove(
            "active",
            "flip-next",
            "flip-prev"
        );


        if (index === currentPage) {

            page.classList.add("active");


            /* Restart animation */

            void page.offsetWidth;


            if (pageDirection === "next") {

                page.classList.add("flip-next");

            } else {

                page.classList.add("flip-prev");

            }

        }

    });


    /* Reset gift */

    if (isGiftPage()) {

        resetGift();

    }


    updateIndicator();

}


/* =========================================================
   DETECT GIFT PAGE
========================================================= */

function isGiftPage() {

    if (!giftBtn) return false;


    const giftPage =
        giftBtn.closest(".page");


    if (!giftPage) return false;


    return giftPage.classList.contains("active");

}


/* =========================================================
   RESET GIFT
========================================================= */

function resetGift() {

    giftAnimating = false;

    if (!giftBtn) return;

    giftBtn.classList.remove("opened");
    giftBtn.disabled = false;

}


/* =========================================================
   PAGE INDICATOR
========================================================= */

function updateIndicator() {

    if (!pageIndicator) return;


    if (!bookOpened) {

        pageIndicator.textContent = "Cover";

        return;

    }


    if (currentPage === 0) {

        pageIndicator.textContent = "01";

    }

    else if (currentPage < 11) {

        pageIndicator.textContent =
            String(currentPage + 1)
            .padStart(2, "0");

    }

    else if (currentPage === 11) {

        pageIndicator.textContent =
            "Birthday";

    }

    else if (currentPage === 12) {

        pageIndicator.textContent =
            "Letter";

    }

    else if (currentPage === 13) {

        pageIndicator.textContent =
            "Surprise";

    }

    else {

        pageIndicator.textContent =
            "Forever";

    }

}


/* =========================================================
   NEXT PAGE
   DI SINI LOCK 3 DETIK
========================================================= */

if (nextBtn) {

    nextBtn.addEventListener(
        "click",
        function () {

            if (!bookOpened) return;


            /* =========================================
               CEGAH SPAM CLICK
            ========================================= */

            if (nextLocked) {

                return;

            }


            /* =========================================
               CEK HALAMAN TERAKHIR
            ========================================= */

            if (
                currentPage >=
                pages.length - 1
            ) {

                return;

            }


            /* =========================================
               LOCK NEXT SELAMA 3 DETIK
            ========================================= */

            lockNextButton();


            /* =========================================
               PINDAH HALAMAN
            ========================================= */

            pageDirection = "next";

            currentPage++;

            playPageSound();

            updatePage();


            /* =========================================
               BIRTHDAY PAGE
            ========================================= */

            if (currentPage === 11) {

                startTypewriter();

            }

        }
    );

}


/* =========================================================
   PREVIOUS PAGE
   TIDAK ADA LOCK
========================================================= */

if (prevBtn) {

    prevBtn.addEventListener(
        "click",
        function () {

            if (!bookOpened) return;


            /* Previous bebas kapan saja */

            if (currentPage > 0) {

                pageDirection = "prev";

                currentPage--;

                playPageSound();

                updatePage();

            }

        }
    );

}


/* =========================================================
   PAGE SOUND
========================================================= */

function playPageSound() {

    if (!pageSound) return;


    pageSound.currentTime = 0;

    pageSound.volume = 0.5;


    pageSound.play().catch(() => {

        console.log(
            "Page sound belum tersedia."
        );

    });

}


/* =========================================================
   KEYBOARD
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (!bookOpened) return;


        /* =========================================
           ARROW RIGHT
           IKUT TERKUNCI 3 DETIK
        ========================================= */

        if (event.key === "ArrowRight") {

            if (nextBtn) {

                nextBtn.click();

            }

        }


        /* =========================================
           ARROW LEFT
           BEBAS
        ========================================= */

        if (event.key === "ArrowLeft") {

            if (prevBtn) {

                prevBtn.click();

            }

        }

    }
);


/* =========================================================
   TYPEWRITER
========================================================= */

function startTypewriter() {

    const element =
        document.getElementById("typewriter");


    if (!element) return;


    if (typewriterStarted) return;


    typewriterStarted = true;


    const text =
        "Semoga di usia yang baru ini, setiap langkahmu dipenuhi kebahagiaan. Semoga semua impianmu perlahan menjadi nyata, dan semoga kamu selalu menemukan alasan untuk tersenyum. Happy Birthday, My Heart. ❤️";


    let index = 0;

    element.textContent = "";


    function type() {

        if (index < text.length) {

            element.textContent +=
                text.charAt(index);

            index++;


            setTimeout(
                type,
                35
            );

        }

    }


    type();

}


/* =========================================================
   GIFT
========================================================= */

if (giftBtn) {

    giftBtn.addEventListener(
        "click",
        function () {


            /* Jangan bisa spam gift */

            if (giftAnimating) return;


            giftAnimating = true;


            /* Buka gift */

            giftBtn.classList.add(
                "opened"
            );


            /* Love rain */

            createHeartRain();


            /* Sparkles */

            createGiftSparkles();


            /*
               Tunggu 3 detik
               sebelum halaman terakhir
            */

            setTimeout(
                function () {


                    /* Fireworks */

                    startFireworks();


                    /* Masuk final page */

                    if (
                        currentPage <
                        pages.length - 1
                    ) {

                        pageDirection = "next";

                        currentPage++;

                        playPageSound();

                        updatePage();

                    }

                },
                3000
            );

        }
    );

}


/* =========================================================
   LOVE RAIN
========================================================= */

function createHeartRain() {

    const hearts = [
        "♥",
        "♡",
        "❤",
        "💕"
    ];


    const colors = [
        "#e8799d",
        "#f3a6bd",
        "#d86d91",
        "#ffcadb",
        "#ffffff"
    ];


    for (let i = 0; i < 80; i++) {

        const heart =
            document.createElement("div");


        heart.className =
            "gift-heart";


        heart.textContent =
            hearts[
                Math.floor(
                    Math.random() *
                    hearts.length
                )
            ];


        heart.style.left =
            Math.random() * 100 +
            "vw";


        heart.style.fontSize =
            14 +
            Math.random() * 30 +
            "px";


        heart.style.color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        const duration =
            2500 +
            Math.random() * 2500;


        heart.style.animationDuration =
            duration + "ms";


        heart.style.animationDelay =
            Math.random() * 800 +
            "ms";


        document.body.appendChild(
            heart
        );


        setTimeout(
            function () {

                heart.remove();

            },
            duration + 1200
        );

    }

}


/* =========================================================
   GIFT SPARKLES
========================================================= */

function createGiftSparkles() {

    for (let i = 0; i < 35; i++) {

        const sparkle =
            document.createElement("div");


        sparkle.className =
            "gift-sparkle";


        sparkle.style.left =
            Math.random() * 100 +
            "vw";


        sparkle.style.top =
            10 +
            Math.random() * 70 +
            "vh";


        sparkle.style.animationDelay =
            Math.random() * 1000 +
            "ms";


        document.body.appendChild(
            sparkle
        );


        setTimeout(
            function () {

                sparkle.remove();

            },
            4000
        );

    }

}


/* =========================================================
   FIREWORKS SETUP
========================================================= */

if (fireworksCanvas) {

    fireworksCtx =
        fireworksCanvas.getContext("2d");

}


/* =========================================================
   FIREWORKS RESIZE
========================================================= */

function resizeFireworksCanvas() {

    if (!fireworksCanvas) return;


    fireworksCanvas.width =
        window.innerWidth;

    fireworksCanvas.height =
        window.innerHeight;

}


resizeFireworksCanvas();


window.addEventListener(
    "resize",
    resizeFireworksCanvas
);


/* =========================================================
   FIREWORK COLOR
========================================================= */

function randomFireworkColor() {

    const colors = [

        "#ffb6c9",
        "#ffd6e3",
        "#ffffff",
        "#f7d794",
        "#e98eac",
        "#f4b5c8"

    ];


    return colors[
        Math.floor(
            Math.random() *
            colors.length
        )
    ];

}


/* =========================================================
   CREATE FIREWORK
========================================================= */

function createFirework(
    x,
    y,
    color
) {

    const particleCount = 70;


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const angle =
            (Math.PI * 2 / particleCount) *
            i;


        const speed =
            2 +
            Math.random() * 5;


        fireworksParticles.push({

            x: x,

            y: y,

            vx:
                Math.cos(angle) *
                speed,

            vy:
                Math.sin(angle) *
                speed,

            life:
                70 +
                Math.random() * 30,

            maxLife:
                100,

            size:
                1 +
                Math.random() * 2,

            color:
                color

        });

    }

}


/* =========================================================
   FIREWORK ANIMATION
========================================================= */

function animateFireworks() {

    if (!fireworksCtx) return;

    if (!fireworksRunning) return;


    fireworksCtx.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );


    fireworksParticles =
        fireworksParticles.filter(
            particle => {


                particle.x +=
                    particle.vx;


                particle.y +=
                    particle.vy;


                /* Gravity */

                particle.vy +=
                    0.045;


                /* Air resistance */

                particle.vx *=
                    0.985;

                particle.vy *=
                    0.985;


                particle.life--;


                const opacity =
                    particle.life /
                    particle.maxLife;


                fireworksCtx.beginPath();


                fireworksCtx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );


                fireworksCtx.fillStyle =
                    particle.color;


                fireworksCtx.globalAlpha =
                    opacity;


                fireworksCtx.shadowBlur =
                    12;


                fireworksCtx.shadowColor =
                    particle.color;


                fireworksCtx.fill();


                return particle.life > 0;

            }
        );


    fireworksCtx.globalAlpha = 1;

    fireworksCtx.shadowBlur = 0;


    requestAnimationFrame(
        animateFireworks
    );

}


/* =========================================================
   START FIREWORKS
========================================================= */

function startFireworks() {

    if (!fireworksCanvas) return;

    if (!fireworksCtx) return;


    /* Stop previous fireworks */

    fireworksRunning = false;

    fireworksParticles = [];


    fireworksRunning = true;


    fireworksCanvas.classList.add(
        "active"
    );


    animateFireworks();


    /* FIREWORK 1 */

    setTimeout(
        function () {

            createFirework(
                window.innerWidth * 0.25,
                window.innerHeight * 0.32,
                randomFireworkColor()
            );

        },
        300
    );


    /* FIREWORK 2 */

    setTimeout(
        function () {

            createFirework(
                window.innerWidth * 0.72,
                window.innerHeight * 0.28,
                randomFireworkColor()
            );

        },
        850
    );


    /* FIREWORK 3 */

    setTimeout(
        function () {

            createFirework(
                window.innerWidth * 0.50,
                window.innerHeight * 0.22,
                randomFireworkColor()
            );

        },
        1400
    );


    /* FIREWORK 4 */

    setTimeout(
        function () {

            createFirework(
                window.innerWidth * 0.18,
                window.innerHeight * 0.48,
                randomFireworkColor()
            );

        },
        1900
    );


    /* FIREWORK 5 */

    setTimeout(
        function () {

            createFirework(
                window.innerWidth * 0.82,
                window.innerHeight * 0.45,
                randomFireworkColor()
            );

        },
        2300
    );


    /* FINAL WHITE BURST */

    setTimeout(
        function () {

            createFirework(
                window.innerWidth * 0.50,
                window.innerHeight * 0.30,
                "#ffffff"
            );

        },
        2800
    );


    /* STOP */

    setTimeout(
        function () {

            fireworksRunning = false;

            fireworksCanvas.classList.remove(
                "active"
            );

            fireworksParticles = [];


            fireworksCtx.clearRect(
                0,
                0,
                fireworksCanvas.width,
                fireworksCanvas.height
            );

        },
        6500
    );

}


/* =========================================================
   INITIAL STATE
========================================================= */

updatePage();