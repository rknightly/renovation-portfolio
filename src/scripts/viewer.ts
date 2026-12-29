// Full-screen photo viewer. Without JavaScript, photo links just open the image.
const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-photo]")];
const viewer = document.querySelector<HTMLDialogElement>("#viewer")!;
const image = viewer.querySelector("img")!;
const caption = viewer.querySelector("p")!;
let current = 0;

function show(index: number) {
  current = (index + links.length) % links.length;
  const link = links[current];
  image.src = link.href;
  image.alt = link.querySelector("img")!.alt;
  caption.textContent = link.dataset.caption ?? "";
}

links.forEach((link, index) =>
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }),
);

viewer.addEventListener("click", (event) => {
  const button = (event.target as HTMLElement).closest("button");
  if (button?.dataset.step) show(current + Number(button.dataset.step));
  else if (event.target !== image) viewer.close();
});

viewer.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") show(current - 1);
  if (event.key === "ArrowRight") show(current + 1);
});

let touchStart = 0;
viewer.addEventListener("touchstart", (e) => (touchStart = e.changedTouches[0].clientX), { passive: true });
viewer.addEventListener("touchend", (e) => {
  const moved = e.changedTouches[0].clientX - touchStart;
  if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
});
