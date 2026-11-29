
/* =====================================
   THE LAST TRANSMISSION
   Classified Mystery Access
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const receiver = document.querySelector(".receiver-section");

  if (!receiver) return;

  document.addEventListener("transmissionComplete", () => {

    // Prevent duplicate puzzle screens
    if (document.getElementById("secret-terminal")) return;

    // Create the secret terminal
    const terminal = document.createElement("div");
    terminal.id = "secret-terminal";
    terminal.style.marginTop = "25px";
    terminal.style.padding = "22px";
    terminal.style.border = "1px solid #75505a";
    terminal.style.background = "#12090c";
    terminal.style.textAlign = "center";

    // Terminal heading
    const heading = document.createElement("h3");
    heading.textContent = "CLASSIFIED TRANSMISSION";
    heading.style.color = "#ff5c61";
    heading.style.letterSpacing = "3px";
    heading.style.fontSize = "13px";

    // Instructions
    const instructions = document.createElement("p");
    instructions.textContent =
      "Three clues were hidden in the transmissions. " +
      "Recover the three-digit access code to unlock the final log.";
    instructions.style.color = "#f1e6d6";
    instructions.style.fontSize = "12px";
    instructions.style.lineHeight = "1.8";

    // Code input
    const codeInput = document.createElement("input");
    codeInput.type = "text";
    codeInput.id = "secret-code";
    codeInput.maxLength = 3;
    codeInput.inputMode = "numeric";
    codeInput.autocomplete = "off";
    codeInput.placeholder = "ENTER 3 DIGITS";
    codeInput.setAttribute("aria-label", "Enter the three-digit access code");

    codeInput.style.width = "180px";
    codeInput.style.padding = "13px";
    codeInput.style.margin = "12px";
    codeInput.style.background = "#1b1114";
    codeInput.style.color = "#9dff7a";
    codeInput.style.border = "1px solid #75505a";
    codeInput.style.textAlign = "center";
    codeInput.style.fontSize = "20px";
    codeInput.style.letterSpacing = "8px";

    // Unlock button
    const unlockButton = document.createElement("button");
    unlockButton.type = "button";
    unlockButton.className = "tune-button";
    unlockButton.textContent = "DECODE TRANSMISSION";

    // Feedback message
    const feedback = document.createElement("p");
    feedback.id = "code-feedback";
    feedback.setAttribute("aria-live", "polite");
    feedback.style.fontSize = "12px";
    feedback.style.marginTop = "15px";

    terminal.appendChild(heading);
    terminal.appendChild(instructions);
    terminal.appendChild(codeInput);
    terminal.appendChild(unlockButton);
    terminal.appendChild(feedback);

    receiver.appendChild(terminal);

    // Check the visitor's answer
    function checkCode() {

      const enteredCode = codeInput.value.trim();

      if (!/^\d{3}$/.test(enteredCode)) {
        feedback.style.color = "#ff5c61";
        feedback.textContent =
          "Enter exactly three digits to continue.";
        return;
      }

      if (enteredCode !== "404") {
        feedback.style.color = "#ff5c61";
        feedback.textContent =
          "ACCESS DENIED — THE FREQUENCY DOES NOT MATCH.";
        codeInput.value = "";
        codeInput.focus();
        return;
      }

      // Correct code: reveal the final log
      feedback.style.color = "#9dff7a";
      feedback.textContent = "ACCESS GRANTED — FINAL LOG RECOVERED.";

      const finalLog = document.createElement("div");
      finalLog.style.marginTop = "22px";
      finalLog.style.padding = "20px";
      finalLog.style.border = "1px solid #ff5c61";
      finalLog.style.textAlign = "left";

      const logHeading = document.createElement("h3");
      logHeading.textContent = "THE OPERATOR'S FINAL LOG";
      logHeading.style.color = "#ff5c61";

      const logMessage = document.createElement("p");
      logMessage.textContent =
        "If you found this frequency, you were never truly lost. " +
        "I kept this station running because someone, somewhere, " +
        "would eventually need a way back. " +
        "And today, someone finally heard me.";

      logMessage.style.color = "#f1e6d6";
      logMessage.style.lineHeight = "1.9";

      const ending = document.createElement("p");
      ending.textContent = "END OF RECORDING // STATION 04-A";
      ending.style.color = "#9dff7a";
      ending.style.fontSize = "11px";

      finalLog.appendChild(logHeading);
      finalLog.appendChild(logMessage);
      finalLog.appendChild(ending);

      terminal.appendChild(finalLog);

      codeInput.disabled = true;
      unlockButton.disabled = true;
      unlockButton.textContent = "TRANSMISSION UNLOCKED";
    }

    unlockButton.addEventListener("click", checkCode);

    codeInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        checkCode();
      }
    });

  });

});
