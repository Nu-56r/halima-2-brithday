const wish = document.querySelector(".wish");
const portrait = wish.querySelector("figure");
const summary = wish.querySelector("summary");
const letterButton = document.querySelector(".letter-link");
const birthdaySong = document.querySelector("video#birthday-song");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

let reveal;

letterButton.addEventListener("click", () => {
  wish.hidden = false;
  letterButton.setAttribute("aria-expanded", "true");

  summary.focus({ preventScroll: true });
  wish.scrollIntoView({
    behavior: reducedMotion.matches ? "instant" : "smooth"
  });
});

summary.addEventListener("click", () => {
  if (!wish.open && birthdaySong) {
    birthdaySong.play().catch((error) => {
      console.warn("গান চালু করা যায়নি।", error);
    });
  }
});

wish.addEventListener("toggle", () => {
  reveal?.cancel();

  if (wish.open && !reducedMotion.matches && portrait.animate) {
    reveal = portrait.animate(
      [
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0 0 0)" }
      ],
      {
        duration: 560,
        easing: "cubic-bezier(.25,.7,.3,1)"
      }
    );
  }
});
