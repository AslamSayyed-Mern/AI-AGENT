document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('messageInput');
  const sendBtn = document.getElementById('sendBtn');
  const chatMessages = document.getElementById('chatMessages');

  const config = window.AIAgentConfig;
  const gemini = config.ai.api.gemini;

  const API_URL = `${gemini.baseUrl}/models/${gemini.model}:generateContent`;
  const API_KEY = gemini.apiKey;

  const welcomeMessage = config.chat.welcomeMessage;
  const errorMessage = config.chat.errorMessage;

  // Show welcome message
  appendMessage(welcomeMessage, 'ai');

  // Append a chat message to the UI
  function appendMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', sender);
    messageDiv.innerText = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Handle send button click
  sendBtn.addEventListener('click', async () => {
    const userMessage = input.value.trim();
    if (!userMessage) return;

    appendMessage(userMessage, 'user');
    input.value = '';

    // Show "thinking..." while waiting
    const thinking = document.createElement('div');
    thinking.classList.add('message', 'ai');
    thinking.innerText = 'Thinking...';
    chatMessages.appendChild(thinking);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': API_KEY
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: userMessage
                }
              ]
            }
          ]
        })
      });

      const result = await response.json();

      // Remove "thinking..." message
      thinking.remove();

      const aiResponse =
        result?.candidates?.[0]?.content?.parts?.[0]?.text || errorMessage;

      appendMessage(aiResponse, 'ai');
    } catch (error) {
      thinking.remove();
      console.error('Error:', error);
      appendMessage(errorMessage, 'ai');
    }
  });

  // Optional: Allow Enter key to send message
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendBtn.click();
    }
  });
});
