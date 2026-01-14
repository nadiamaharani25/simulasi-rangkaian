let power = false;
let mode = "seri";

let lamp1_Off = false;
let lamp2_Off = false;

const lamp1 = document.getElementById("lamp1");
const lamp2 = document.getElementById("lamp2");
const info = document.getElementById("info");

function changeMode() {
  mode = document.getElementById("mode").value;
  resetAll();
}

function toggle() {
  power = !power;

  // Saklar reset kondisi lampu
  if (power) {
    lamp1_Off = false;
    lamp2_Off = false;

    lamp1.classList.remove("broken");
    lamp2.classList.remove("broken");
  }

  updateState();
}

function offLamp1() {
  lamp1_Off = true;
  lamp1.classList.add("broken");
  updateState();
}

function offLamp2() {
  lamp2_Off = true;
  lamp2.classList.add("broken");
  updateState();
}

function resetAll() {
  power = false;
  lamp1_Off = false;
  lamp2_Off = false;

  lamp1.className = "lamp";
  lamp2.className = "lamp";

  updateState();
}

function updateState() {
  lamp1.classList.remove("on");
  lamp2.classList.remove("on");

  if (!power) {
    info.innerText = "Saklar OFF, arus listrik terputus.";
    info.classList.add("text-white");
    return;
  }

  if (mode === "seri") {
    if (lamp1_Off || lamp2_Off) {
      info.innerText =
        "Rangkaian Seri: Jika satu lampu mati → semua lampu mati.";
      info.classList.add("text-white");
    } else {
      lamp1.classList.add("on");
      lamp2.classList.add("on");

      info.innerText =
        "Rangkaian Seri: Arus mengalir melalui satu jalur.";
      info.classList.add("text-white");
    }
  }

  if (mode === "paralel") {
    if (!lamp1_Off) lamp1.classList.add("on");
    if (!lamp2_Off) lamp2.classList.add("on");

    if (lamp1_Off && lamp2_Off) {
      info.innerText =
        "Rangkaian Paralel: Semua lampu mati.";
      info.classList.add("text-white");
    } else if (lamp1_Off) {
      info.innerText =
        "Rangkaian Paralel: Jika lampu 1 mati, lampu 2 tetap menyala.";
      info.classList.add("text-white");
    } else if (lamp2_Off) {
      info.innerText =
        "Rangkaian Paralel: Jika lampu 2 mati, lampu 1 tetap menyala.";
      info.classList.add("text-white");
    } else {
      info.innerText =
        "Rangkaian Paralel: Setiap lampu memiliki jalurnya sendiri.";
      info.classList.add("text-white");
    }
  }
}
