const progress = document.createElement("div");
progress.className = "reading-progress";
progress.setAttribute("aria-hidden", "true");
document.body.append(progress);

let progressFrame = 0;
function updateProgress() {
  progressFrame = 0;
  const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
  const maxScroll = scrollHeight - clientHeight;
  const fraction =
    maxScroll > 0 ? Math.max(0, Math.min(scrollTop / maxScroll, 1)) : 0;
  progress.style.setProperty("--reading-progress", fraction);
}
function scheduleProgress() {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
}
window.addEventListener("scroll", scheduleProgress, { passive: true });
window.addEventListener("resize", scheduleProgress);
window.addEventListener("pageshow", scheduleProgress);
new ResizeObserver(scheduleProgress).observe(document.body);
updateProgress();

const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
if (motion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.add("motion-arrived");
      reveal.unobserve(target);
    }
  }, { rootMargin: "0px 0px -28px 0px" });
  const targets = document.querySelectorAll(
    ".achievement-feature, .section-title, .project-card, .experience-item, " +
      ".education-item, .story-heading, .story-section figure, .case-contact",
  );
  targets.forEach((target) => reveal.observe(target));
}

for (const preview of document.querySelectorAll(".project-preview")) {
  preview.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || !motion.matches) return;
      const { left, top } = preview.getBoundingClientRect();
      preview.style.setProperty("--preview-x", `${event.clientX - left}px`);
      preview.style.setProperty("--preview-y", `${event.clientY - top}px`);
      preview.classList.add("is-tracking");
    },
    { passive: true },
  );
  preview.addEventListener("pointerleave", () => {
    preview.classList.remove("is-tracking");
  });
}
