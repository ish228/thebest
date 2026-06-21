const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slide");

let current = 0;

let startX = 0;
let startY = 0;

let isDragging = false;

let width = slides[0].offsetWidth;

/* ====================== */
/* ACTIVE СЛАЙД */
/* ====================== */

function setActiveSlide() {

    slides.forEach((slide, index) => {

        slide.classList.toggle(
            "active",
            index === current
        );

    });

}

/* ====================== */
/* ОБНОВЛЕНИЕ */
/* ====================== */

function update(animated = true) {

    width = slides[0].offsetWidth;

    slider.style.transition =
        animated
            ? "transform .35s ease"
            : "none";

    slider.style.transform =
        `translateX(-${current * width}px)`;

    setActiveSlide();
}

/* ====================== */
/* КЛАВИАТУРА */
/* ====================== */

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        current++;

    }

    if (e.key === "ArrowLeft") {

        current--;

    }

    current = Math.max(
        0,
        Math.min(
            current,
            slides.length - 1
        )
    );

    update();

});

/* ====================== */
/* TOUCH START */
/* ====================== */

document.addEventListener("touchstart", (e) => {

    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;

    isDragging = true;

    slider.style.transition = "none";

});

/* ====================== */
/* TOUCH MOVE */
/* ====================== */

document.addEventListener("touchmove", (e) => {

    if (!isDragging) return;

    const currentSlide =
        slides[current];

    const gallery =
        currentSlide.querySelector(".gallery");

    /* Если внутри галереи листают вниз —
       горизонтальный слайдер не двигаем */

    if (gallery && gallery.scrollTop > 0) {

        return;

    }

    const currentX =
        e.touches[0].clientX;

    const currentY =
        e.touches[0].clientY;

    const diffX =
        currentX - startX;

    const diffY =
        currentY - startY;

    /* вертикальный жест */

    if (
        Math.abs(diffY) >
        Math.abs(diffX)
    ) {
        return;
    }

    const move =
        -current * width + diffX;

    slider.style.transform =
        `translateX(${move}px)`;

});

/* ====================== */
/* TOUCH END */
/* ====================== */

document.addEventListener("touchend", (e) => {

    if (!isDragging) return;

    isDragging = false;

    const currentSlide =
        slides[current];

    const gallery =
        currentSlide.querySelector(".gallery");

    /* если галерея не наверху
       запрещаем смену слайда */

    if (
        gallery &&
        gallery.scrollTop > 0
    ) {

        update();

        return;
    }

    const endX =
        e.changedTouches[0].clientX;

    const diff =
        endX - startX;

    const threshold = 60;

    if (
        diff < -threshold &&
        current < slides.length - 1
    ) {

        current++;

    }

    if (
        diff > threshold &&
        current > 0
    ) {

        current--;

    }

    update();

});

/* ====================== */
/* RESIZE */
/* ====================== */

window.addEventListener(
    "resize",
    () => {

        update(false);

    }
);

/* ====================== */
/* START */
/* ====================== */

update(false);