//seelect element

const menuBox = document.querySelector(".header_l");
const menuTop = document.querySelector(".menu_bar-top");
const menuBottom = document.querySelector(".menu_bar-bottom");
const modal = document.querySelector(".modal");

//menu state
let menuOpen = false;

function onClick() {
  if (!menuOpen) {
    openModal();
  } else {
    closeModal();
  }
}

function openModal() {
  menuTop.style.top = "6.4px";
  menuBottom.style.bottom = "7.4px";
  menuTop.style.transform = "rotate(45deg)";
  menuBottom.style.transform = "rotate(-45deg)";
  modal.style.display = "block";
  menuOpen = !menuOpen;
  menuBox.removeEventListener("mouseenter", handleMouseEnter);
  menuBox.removeEventListener("mouseleave", handleMouseLeave);
}

function closeModal() {
  menuTop.style.top = "0px";
  menuBottom.style.bottom = "0px";
  menuTop.style.transform = "rotate(0deg)";
  menuBottom.style.transform = "rotate(0deg)";
  modal.style.display = "none";
  menuOpen = !menuOpen;
  menuBox.addEventListener("mouseenter", handleMouseEnter);
  menuBox.addEventListener("mouseleave", handleMouseLeave);
}

function handleMouseEnter() {
  if (menuOpen) return; // ignore hover while modal is open
  menuTop.style.top = "3px";
  menuBottom.style.bottom = "3px";
}

function handleMouseLeave() {
  if (menuOpen) return;
  menuTop.style.top = "0px";
  menuBottom.style.bottom = "0px";
}

menuBox.addEventListener("mouseenter", handleMouseEnter);
menuBox.addEventListener("mouseleave", handleMouseLeave);

//////////////////////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".box_top-value");
  counters.forEach(el => {
    const txt = el.textContent.trim();
    const m = txt.match(/^([\d,.]+)\s*([Mkx%]?)$/i);
    if (!m) return;
    const raw = parseFloat(m[1].replace(/,/g, ""));
    const suffix = (m[2] || "").toLowerCase();

    let multiplier = 1;
    if (suffix === "m") multiplier = 1_000_000;
    else if (suffix === "k") multiplier = 1_000;
    else multiplier = suffix === "x" ? 1 : 1;

    const target = raw * multiplier;
    const duration = 1200;
    const fps = 30;
    const steps = Math.max(1, Math.round((duration / 1000) * fps));
    let current = 0;
    const step = target / steps;
    let i = 0;

    const tick = setInterval(() => {
      i++;
      current += step;
      if (i >= steps) {
        clearInterval(tick);
        // final display: preserve original formatting/suffix
        if (suffix === "m")
          el.textContent =
            (raw % 1 === 0 ? raw.toFixed(0) : raw.toFixed(1)) + "M";
        else if (suffix === "k")
          el.textContent = Math.round(raw).toLocaleString() + "k";
        else if (suffix === "x")
          el.textContent =
            (raw % 1 === 0 ? raw.toFixed(0) : raw.toFixed(1)) + "x";
        else el.textContent = Math.round(target).toLocaleString();
        return;
      }

      // intermediate display
      if (suffix === "m") {
        const v = current / 1_000_000;
        el.textContent =
          (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, "") + "M";
      } else if (suffix === "k") {
        el.textContent = Math.round(current / 1000).toLocaleString() + "k";
      } else if (suffix === "x") {
        const v = current / multiplier;
        el.textContent = (Math.round(v * 10) / 10).toFixed(1) + "x";
      } else {
        el.textContent = Math.round(current).toLocaleString();
      }
    }, 1000 / fps);
  });
});
