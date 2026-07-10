const DPAD = {
  UP: "ArrowUp",
  DOWN: "ArrowDown",
  LEFT: "ArrowLeft",
  RIGHT: "ArrowRight",
  SELECT: "Enter",
};

const CARDINALS = [
  "N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE",
  "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW",
];

function focusables() {
  return Array.from(
    document.querySelectorAll(".focusable:not([disabled]):not(.hidden)")
  ).filter((el) => el.offsetParent !== null);
}

function moveFocus(direction) {
  const els = focusables();
  if (!els.length) return;
  const idx = els.indexOf(document.activeElement);
  if (idx === -1) {
    els[0].focus();
    return;
  }
  const next =
    direction === "up" || direction === "left"
      ? idx > 0 ? idx - 1 : els.length - 1
      : idx < els.length - 1 ? idx + 1 : 0;
  els[next].focus();
}

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case DPAD.UP:
      moveFocus("up");
      break;
    case DPAD.DOWN:
      moveFocus("down");
      break;
    case DPAD.LEFT:
      moveFocus("left");
      break;
    case DPAD.RIGHT:
      moveFocus("right");
      break;
    case DPAD.SELECT:
      if (document.activeElement.classList.contains("focusable")) {
        document.activeElement.click();
      }
      break;
    default:
      return;
  }
  e.preventDefault();
});

const startScreen = document.getElementById("start-screen");
const compassScreen = document.getElementById("compass-screen");
const enableBtn = document.getElementById("enable-btn");
const degreesEl = document.getElementById("heading-degrees");
const cardinalEl = document.getElementById("heading-cardinal");
const needleEl = document.getElementById("needle");

function cardinalFor(deg) {
  const idx = Math.round(deg / 22.5) % 16;
  return CARDINALS[idx];
}

function handleOrientation(e) {
  if (e.alpha == null) return;
  const heading = e.alpha;
  degreesEl.textContent = Math.round(heading) + "°";
  cardinalEl.textContent = cardinalFor(heading);
  needleEl.style.setProperty("--rot", heading + "deg");
}

function startCompass() {
  window.addEventListener("deviceorientation", handleOrientation);
  startScreen.classList.add("hidden");
  compassScreen.classList.remove("hidden");
}

enableBtn.addEventListener("click", () => {
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    DeviceOrientationEvent.requestPermission().then((state) => {
      if (state === "granted") startCompass();
    });
  } else {
    startCompass();
  }
});

window.addEventListener("load", () => {
  enableBtn.focus();
});
