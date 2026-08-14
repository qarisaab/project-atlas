const input = document.getElementById("userInput");
const button = document.getElementById("sendButton");
const chat = document.getElementById("chatContainer");

async function sendMessage() {
    const message = input.value.trim();

    if (message === "") {
        return;
    }

    // Create the user's message
    const userMessage = document.createElement("p");
    userMessage.classList.add("user-message");
    userMessage.textContent = "You: " + message;
    chat.appendChild(userMessage);

    // Create the AI loading message
    const aiMessage = document.createElement("p");
    aiMessage.classList.add("ai-message");
    aiMessage.textContent = "🤖 Atlas is thinking...";
    chat.appendChild(aiMessage);

    // Scroll to the newest message
    chat.scrollTop = chat.scrollHeight;

    // Send the message to the server
    const response = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            message: message
        })
    });

    const data = await response.json();

    // Update the AI message
    aiMessage.textContent = "🤖 Atlas: " + data.reply;

    // Scroll again after the response arrives
    chat.scrollTop = chat.scrollHeight;

    // Clear the input
    input.value = "";
}

button.addEventListener("click", sendMessage);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});