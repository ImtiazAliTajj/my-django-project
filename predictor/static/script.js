document.addEventListener("DOMContentLoaded", () => {

  // -------- Download Modal --------
  const modal = document.getElementById("download-modal");
  const downloadBtn = document.getElementById("download-btn");
  const closeBtn = modal.querySelector(".close");
  const form = document.getElementById("download-form");
  const thankYouMsg = document.getElementById("thank-you-msg");

  // Status & Progress elements
  const downloadStatus = document.createElement("div");
  downloadStatus.id = "download-status";
  downloadStatus.style.display = "none";
  downloadStatus.style.marginTop = "10px";
  downloadStatus.style.fontWeight = "bold";
  downloadStatus.style.color = "#ffd700";
  downloadStatus.textContent = "Preparing download...";
  form.insertAdjacentElement("afterend", downloadStatus);

  const progressContainer = document.createElement("div");
  progressContainer.id = "progress-container";
  progressContainer.style.display = "none";
  progressContainer.style.width = "100%";
  progressContainer.style.background = "rgba(255,255,255,0.2)";
  progressContainer.style.borderRadius = "10px";
  progressContainer.style.marginTop = "10px";
  progressContainer.style.position = "relative";

  const progressBar = document.createElement("div");
  progressBar.id = "progress-bar";
  progressBar.style.width = "0%";
  progressBar.style.height = "20px";
  progressBar.style.background = "#ffd700";
  progressBar.style.borderRadius = "10px";
  progressBar.style.transition = "width 0.2s ease";

  const progressText = document.createElement("span");
  progressText.id = "progress-text";
  progressText.style.position = "absolute";
  progressText.style.left = "50%";
  progressText.style.top = "50%";
  progressText.style.transform = "translate(-50%, -50%)";
  progressText.style.color = "#000";
  progressText.style.fontWeight = "bold";
  progressText.textContent = "0%";

  progressContainer.appendChild(progressBar);
  progressContainer.appendChild(progressText);
  form.insertAdjacentElement("afterend", progressContainer);

  // Open/Close modal
  downloadBtn.addEventListener("click", () => modal.style.display = "block");
  closeBtn.addEventListener("click", () => modal.style.display = "none");
  window.addEventListener("click", e => { if (e.target === modal) modal.style.display = "none"; });

  // -------- Download Form Submit --------
  form.addEventListener("submit", async e => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      if (!name || !email) {
          alert("Please fill your name and email.");
          return;
      }

      downloadStatus.style.display = "block";
      progressContainer.style.display = "block";
      progressBar.style.width = "0%";
      progressText.textContent = "0%";

      try {
          // Register download & send email
          const res = await fetch(REGISTER_DOWNLOAD_URL, {
              method: "POST",
              headers: {
                  "Content-Type": "application/json",
                  "X-CSRFToken": document.querySelector('[name=csrfmiddlewaretoken]').value
              },
              body: JSON.stringify({ name, email })
          });

          const data = await res.json();
          if (data.status !== "success") {
              alert(data.message || "Registration failed!");
              downloadStatus.style.display = "none";
              progressContainer.style.display = "none";
              return;
          }

          // Fake smooth progress 1 → 100
          let progress = 0;
          const interval = setInterval(() => {
              progress++;
              progressBar.style.width = progress + "%";
              progressText.textContent = progress + "%";

              if (progress >= 100) {
                  clearInterval(interval);

                  // Trigger actual download
                  fetch(DOWNLOAD_PROJECT_URL)
                    .then(res => {
                        if (!res.ok) throw new Error("File not found");
                        return res.blob();
                    })
                    .then(blob => {
                        const link = document.createElement("a");
                        link.href = window.URL.createObjectURL(blob);
                        link.download = "simple_number_predictor_ai_project.zip";
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);

                        downloadStatus.style.display = "none";
                        progressContainer.style.display = "none";

                        form.style.display = "none";
                        thankYouMsg.style.display = "block";
                        setTimeout(() => {
                            form.style.display = "block";
                            thankYouMsg.style.display = "none";
                            form.reset();
                            modal.style.display = "none";
                        }, 3000);
                    })
                    .catch(err => {
                        alert("Error downloading file. Try again.");
                        console.error(err);
                        downloadStatus.style.display = "none";
                        progressContainer.style.display = "none";
                    });
              }
          }, 30); // ~3 seconds to reach 100%

      } catch (err) {
          downloadStatus.style.display = "none";
          progressContainer.style.display = "none";
          alert("Error processing download. Please try again.");
          console.error(err);
      }
  });

  // -------- Predict Number --------
  const predictForm = document.getElementById("predict-form");
  const numInput = document.getElementById("num-input");
  const resultDiv = document.getElementById("result");

  predictForm.addEventListener("submit", async e => {
      e.preventDefault();
      const num = numInput.value.trim();
      if (!num) { 
          resultDiv.textContent = "Please enter a number!"; 
          return; 
      }

      try {
          resultDiv.textContent = "Predicting...";
          const res = await fetch(window.location.href, {
              method: "POST",
              headers: {
                  "Content-Type": "application/json",
                  "X-Requested-With": "XMLHttpRequest",
                  "X-CSRFToken": document.querySelector('[name=csrfmiddlewaretoken]').value
              },
              body: JSON.stringify({ num })
          });

          if (!res.ok) throw new Error("Server error");
          const data = await res.json();
          resultDiv.textContent = `Predicted Value: ${data.result}`;
      } catch (err) {
          resultDiv.textContent = "Error predicting number!";
          console.error(err);
      }
  });

});
