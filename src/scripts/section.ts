// Shows the current photo category in the top bar while its photos, but not its own heading, are in view.
const label = document.querySelector<HTMLElement>("#current-section")!;
const bar = document.querySelector<HTMLElement>(".bar")!;
const categories = [...document.querySelectorAll<HTMLElement>(".category")];

function update() {
  const edge = bar.getBoundingClientRect().bottom;
  const current = categories.find((category) => {
    const heading = category.querySelector("h3")!;
    return heading.getBoundingClientRect().bottom <= edge && category.getBoundingClientRect().bottom > edge;
  });
  label.textContent = current?.querySelector("h3")!.textContent ?? "";
}

addEventListener("scroll", update, { passive: true });
addEventListener("resize", update);
update();
