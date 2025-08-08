// AI Agent Configuration
const AIAgentConfig = {
    // Basic Settings
    name: "My AI Agent",
    version: "1.0.0",
    description: "Your personal AI assistant",

    // Branding
    branding: {
        title: "My AI Agent",
        subtitle: "Your personal AI assistant",
        logo: "AI",
        primaryColor: "#3b82f6",
        secondaryColor: "rgba(16, 185, 129, 1)"
    },

    // Chat Settings
    chat: {
        maxMessageLength: 4000,
        typingDelay: {
            min: 1000,
            max: 3000
        },
        welcomeMessage: "Hello! I'm your AI assistant. How can I help you today?",
        errorMessage: "Sorry, I encountered an error. Please try again.",
        placeholder: "Ask anything..."
    },

    // Features
    features: {
        voiceInput: true,
        fileUpload: true,
        search: true,
        autoResize: true,
        typingIndicator: true,
        messageTimestamps: true
    },

    // AI Service Configuration
    ai: {
        // ✅ Set to 'gemini'
        provider: 'gemini',

        api: {
            gemini: {
                baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
                model: 'gemini-2.0-flash',
                apiKey: 'AIzaSyB0lT_kYtCGlhdEdwtGfU-mEf7hPPjq88w' // Replace securely
            },

            // Keep other providers if needed
            // ollama: {
            //     baseUrl: 'http://localhost:11434',
            //     model: 'llama3.2:1b',
            //     stream: false
            // },
            // openai: {
            //     baseUrl: 'https://api.openai.com/v1',
            //     model: 'gpt-3.5-turbo',
            //     maxTokens: 1000,
            //     temperature: 0.7
            // },
            // anthropic: {
            //     baseUrl: 'https://api.anthropic.com/v1',
            //     model: 'claude-3-sonnet-20240229',
            //     maxTokens: 1000
            // }
        },

        // Simulated responses (optional fallback)
        simulated: {
            responses: [
                "That's an interesting question! Let me think about that...",
                "I understand what you're asking. Here's what I can tell you...",
                "Great question! Based on my knowledge, I would say...",
                "I'm here to help! Let me provide you with some information...",
                "Thanks for asking! Here's my response to your query..."
            ],
            keywords: {
                hello: "Hello! How can I assist you today?",
                hi: "Hello! How can I assist you today?",
                help: "I'm here to help! You can ask me questions, request information, or just chat. What would you like to know?",
                weather: "I can't check the weather in real-time, but I can help you find weather information or answer other questions!",
                time: () => `The current time is ${new Date().toLocaleTimeString()}.`,
                date: () => `Today is ${new Date().toLocaleDateString()}.`,
                thank: "You're welcome! Is there anything else I can help you with?",
                bye: "Goodbye! Feel free to come back anytime if you have more questions.",
                goodbye: "Goodbye! Feel free to come back anytime if you have more questions."
            }
        }
    },

    // UI Settings
    ui: {
        theme: 'light',
        fontSize: 'medium',
        animations: true,
        soundEffects: false,
        autoScroll: true
    },

    // Security
    security: {
        maxRequestsPerMinute: 60,
        allowedFileTypes: ['.txt', '.pdf', '.doc', '.docx', '.jpg', '.png'],
        maxFileSize: 10 * 1024 * 1024, // 10MB
        enableContentFilter: false
    },

    // Analytics (optional)
    analytics: {
        enabled: false,
        trackMessages: false,
        trackErrors: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AIAgentConfig;
} else {
    window.AIAgentConfig = AIAgentConfig;
}
