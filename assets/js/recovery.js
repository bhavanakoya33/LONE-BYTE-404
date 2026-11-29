
/* =====================================
   THE LAST TRANSMISSION
   Smart URL Recovery System
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const missingUrlElement = document.getElementById("missing-url");
  const recoverySection = document.querySelector(".recovery-section");

  if (!missingUrlElement || !recoverySection) return;

  // Detect the actual requested address
  const currentPath = window.location.pathname;

  missingUrlElement.textContent = currentPath;

  // Store the missing address
  window.lastTransmission = {
    missingPath: currentPath,
    homepage: "/"
  };

  // Recovery information
  const recoveryPanel = document.createElement("div");
  recoveryPanel.className = "recovery-panel";

  const heading = document.createElement("p");
  heading.textContent = "POSSIBLE RECOVERY ROUTES";
  heading.className = "eyebrow";

  const explanation = document.createElement("p");
  explanation.textContent =
    "The requested destination could not be found. " +
    "Check the address for spelling mistakes or choose a route below.";

  explanation.style.color = "#f1e6d6";
  explanation.style.fontSize = "13px";
  explanation.style.lineHeight = "1.8";

  // Go back button
  const backButton = document.createElement("button");
  backButton.type = "button";
  backButton.className = "tune-button";
  backButton.textContent = "GO BACK";

  backButton.addEventListener("click", () => {

    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/";
    }

  });

  recoveryPanel.appendChild(heading);
  recoveryPanel.appendChild(explanation);
  recoveryPanel.appendChild(backButton);

  // Add recovery options before the existing home button
  recoverySection.insertBefore(
    recoveryPanel,
    recoverySection.querySelector(".home-button")
  );

  console.log("Lost signal detected:", currentPath);

});
