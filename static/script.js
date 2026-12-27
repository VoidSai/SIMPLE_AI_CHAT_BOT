async function sendMessage() {

    const input = document.getElementById("message");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if (!message) return;

    chatBox.innerHTML +=
        `<div class="message"><b>You:</b> ${escapeHTML(message)}</div>`;

    input.value = "";

    const loading = document.createElement("div");
    loading.className = "message";
    loading.textContent = "AI is thinking...";
    chatBox.appendChild(loading);

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        loading.textContent = response.ok
            ? "AI: " + data.reply
            : "Error: " + data.error;

    } catch (error) {

        loading.textContent = "Could not connect to the server.";

    }

    chatBox.scrollTop = chatBox.scrollHeight;
}

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}