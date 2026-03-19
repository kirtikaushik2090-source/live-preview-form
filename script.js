document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("nameInput");
  const subscribe = document.getElementById("subscribe");
  const preview = document.getElementById("preview");

  function updatePreview() {
    const name = nameInput.value.trim();
    const isSubs = subscribe.checked;

    preview.innerHTML = "";

    if (name === "") {
      preview.innerHTML = "<p class='err'>Name cannot be empty!</p>";
      return;
    }

    preview.innerHTML = `
      <h3>Hello, ${name}</h3>
      <p class="${isSubs ? "success" : "err"}">
        ${isSubs ? "Subscribed" : "Not Subscribed"}
      </p>
    `;
  }

  nameInput.addEventListener("input", updatePreview);
  subscribe.addEventListener("change", updatePreview);
});