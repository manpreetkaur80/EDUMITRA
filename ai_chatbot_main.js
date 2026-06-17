// Main application logic
class CareerChatApp {
    constructor() {
        this.messages = [];
        this.messageCounter = 1;
        this.isTyping = false;
        this.showSuggestions = true;
        
        this.initializeElements();
        this.setupEventListeners();
        this.setupInitialTime();
        this.autoResizeTextarea();
    }
    
    initializeElements() {
        this.chatMessages = document.getElementById('chatMessages');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.suggestedPrompts = document.getElementById('suggestedPrompts');
        this.messagesContainer = this.chatMessages.querySelector('.messages-container');
    }
    
    setupEventListeners() {
        // Send button click
        this.sendButton.addEventListener('click', () => this.handleSendMessage());
        
        // Enter key to send message
        this.messageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.handleSendMessage();
            }
        });
        
        // Input change to enable/disable send button
        this.messageInput.addEventListener('input', () => {
            this.updateSendButton();
            this.autoResizeTextarea();
        });
        
        // Suggested prompts click handlers
        const promptButtons = document.querySelectorAll('.prompt-button');
        promptButtons.forEach(button => {
            button.addEventListener('click', () => {
                const prompt = button.getAttribute('data-prompt');
                this.handleSendMessage(prompt);
            });
        });
        
        // Voice button (placeholder functionality)
        const voiceButton = document.querySelector('.voice-button');
        voiceButton.addEventListener('click', () => {
            alert('Voice input feature coming soon! 🎤');
        });
        
        // Back button
        const backButton = document.querySelector('.back-button');
        backButton.addEventListener('click', () => {
            if (confirm('Are you sure you want to go back? Your conversation will be lost.')) {
                window.history.back();
            }
        });
    }
    
    setupInitialTime() {
        const initialTimeElement = document.getElementById('initialTime');
        if (initialTimeElement) {
            initialTimeElement.textContent = window.ChatBot.getCurrentTime();
        }
    }
    
    updateSendButton() {
        const hasText = this.messageInput.value.trim().length > 0;
        this.sendButton.disabled = !hasText || this.isTyping;
    }
    
    autoResizeTextarea() {
        this.messageInput.style.height = 'auto';
        const newHeight = Math.min(this.messageInput.scrollHeight, 120);
        this.messageInput.style.height = newHeight + 'px';
    }
    
    async handleSendMessage(customMessage = null) {
        const messageText = customMessage || this.messageInput.value.trim();
        
        if (!messageText || this.isTyping) return;
        
        // Hide suggestions and clear input
        if (this.showSuggestions) {
            this.hideSuggestedPrompts();
        }
        
        if (!customMessage) {
            this.messageInput.value = '';
            this.updateSendButton();
            this.autoResizeTextarea();
        }
        
        // Add user message
        this.addMessage(messageText, false);
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Simulate bot thinking time
        const thinkingTime = 1500 + Math.random() * 1000;
        await this.delay(thinkingTime);
        
        // Hide typing indicator and add bot response
        this.hideTypingIndicator();
        const botResponse = window.ChatBot.getBotResponse(messageText);
        this.addMessage(botResponse, true);
    }
    
    addMessage(text, isBot) {
        this.messageCounter++;
        
        const messageElement = document.createElement('div');
        messageElement.className = `message ${isBot ? 'bot-message' : 'user-message'}`;
        messageElement.setAttribute('data-message-id', this.messageCounter);
        
        const timestamp = window.ChatBot.getCurrentTime();
        
        if (isBot) {
            messageElement.innerHTML = `
                <div class="message-content">
                    <div class="bot-header">
                        <div class="bot-avatar">🎓</div>
                        <span class="bot-name">Career Guide</span>
                    </div>
                    <div class="message-bubble bot-bubble">
                        <p>${this.formatMessage(text)}</p>
                        <p class="message-time">${timestamp}</p>
                    </div>
                </div>
            `;
        } else {
            messageElement.innerHTML = `
                <div class="message-content">
                    <div class="message-bubble user-bubble">
                        <p>${this.escapeHtml(text)}</p>
                        <p class="message-time">${timestamp}</p>
                    </div>
                </div>
            `;
        }
        
        // Insert before typing indicator or at the end
        const typingIndicator = document.getElementById('typingIndicator');
        this.messagesContainer.insertBefore(messageElement, typingIndicator);
        
        // Scroll to bottom
        this.scrollToBottom();
        
        // Store message
        this.messages.push({
            id: this.messageCounter,
            text: text,
            isBot: isBot,
            timestamp: timestamp
        });
    }
    
    formatMessage(text) {
        // Convert markdown-style formatting to HTML
        let formatted = this.escapeHtml(text);
        
        // Bold text (**text**)
        formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
        // Convert line breaks
        formatted = formatted.replace(/\n/g, '<br>');
        
        return formatted;
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        this.typingIndicator.style.display = 'block';
        this.updateSendButton();
        this.scrollToBottom();
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        this.typingIndicator.style.display = 'none';
        this.updateSendButton();
    }
    
    hideSuggestedPrompts() {
        this.showSuggestions = false;
        this.suggestedPrompts.classList.add('fade-out');
        
        setTimeout(() => {
            this.suggestedPrompts.style.display = 'none';
        }, 300);
    }
    
    scrollToBottom() {
        setTimeout(() => {
            this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
        }, 50);
    }
    
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CareerChatApp();
});

// Add some nice touch interactions for mobile
document.addEventListener('touchstart', function() {}, {passive: true});

// Prevent zoom on double tap for better mobile experience
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);