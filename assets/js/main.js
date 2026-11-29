
/* =====================================
   THE LAST TRANSMISSION
   Radio + Mystery Clues
===================================== */

document.addEventListener("DOMContentLoaded", () => {
  const tuneButton = document.getElementById("tune-button");
  const messageDisplay = document.getElementById("broadcast-message");
  const frequencyDisplay = document.querySelector(".receiver-section h2");
  const frequencyLabel = document.querySelector(".active-frequency");

  if (!tuneButton || !messageDisplay || !frequencyDisplay || !frequencyLabel) {
    return;
  }

  const transmissions = [
    {
      frequency: "87.404",
      message: "If you can hear this... the station is still alive.",
      clue: "CLUE 01: Station 04-A. Remember its number: FOUR."
    },
    {
      frequency: "87.440",
      message: "I have searched every frequency. Nobody is answering.",
      clue: "CLUE 02: Not a single reply. How many answers? ZERO."
    },
    {
      frequency: "87.470",
      message: "Whoever finds this signal... the way home is still open.",
      clue: "CLUE 03: The station number appears again. FOUR."
    }
  ];

  let currentTransmission = 0;

  // Create a space for the recovered clues
  const clueDisplay = document.createElement("p");
  clueDisplay.id = "recovered-clue";
  clueDisplay.setAttribute("aria-live", "polite");
  clueDisplay.style.marginTop = "18px";
  clueDisplay.style.color = "#9dff7a";
  clueDisplay.style.fontSize = "12px";
  clueDisplay.style.lineHeight = "1.8";
  messageDisplay.insertAdjacentElement("afterend", clueDisplay);

  tuneButton.addEventListener("click", () => {
    if (currentTransmission >= transmissions.length) return;

    const transmission = transmissions[currentTransmission];

    frequencyDisplay.innerHTML =
      `${transmission.frequency} <span>MHz</span>`;

    messageDisplay.textContent = transmission.message;
    clueDisplay.textContent = transmission.clue;
    frequencyLabel.textContent = transmission.frequency;

    currentTransmission++;

    if (currentTransmission === transmissions.length) {
      tuneButton.textContent = "TRANSMISSION COMPLETE";
      tuneButton.disabled = true;

      document.dispatchEvent(new Event("transmissionComplete"));
    } else {
      tuneButton.textContent = "TUNE NEXT FREQUENCY";
    }
  });
});
