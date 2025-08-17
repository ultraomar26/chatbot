

// Modern Dark Chatbot JS (Full Stack)
const chatContainer = document.getElementById('chat-container');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function appendMessage(sender, text) {
	const msgDiv = document.createElement('div');
	msgDiv.className = sender === 'user' ? 'user-message' : 'bot-message';
	msgDiv.textContent = text;
	chatContainer.appendChild(msgDiv);
	chatContainer.scrollTop = chatContainer.scrollHeight;
}

async function sendToBackend(userText) {
	try {
		const response = await fetch('http://localhost:3000/chat', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ message: userText })
		});
		const data = await response.json();
		return data.reply;
	} catch (error) {
		return 'Error connecting to server.';
	}
}

sendBtn.addEventListener('click', async () => {
	const text = userInput.value.trim();
	if (text) {
		appendMessage('user', text);
		const botResponse = await sendToBackend(text);
		appendMessage('bot', botResponse);
		userInput.value = '';
	}
});

userInput.addEventListener('keydown', (e) => {
	if (e.key === 'Enter') {
		sendBtn.click();
	}
});
