export {};

const main = document.querySelector("main");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (
  main?.querySelector(".hero") &&
  !reducedMotion.matches &&
  "IntersectionObserver" in window
) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("section-enter");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08 },
  );
  main
    .querySelectorAll(
      ".updates-grid h2, .date-list > div, .about-copy, .city-copy, .committee-group",
    )
    .forEach((element) => observer.observe(element));
  reducedMotion.addEventListener("change", () => observer.disconnect(), {
    once: true,
  });
}
