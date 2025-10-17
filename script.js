class ChatWidget {
  constructor() {
    this.isOpen = false;
    this.messagesContainer = document.getElementById('chat-messages');
    this.chatInput = document.getElementById('chat-input');
    this.sendButton = document.getElementById('send-button');
    this.chatButton = document.getElementById('chat-button');
    this.chatWidget = document.getElementById('chat-widget');
    this.chatClose = document.getElementById('chat-close');
    this.emojiButton = document.getElementById('emoji-button');
    this.emojiPicker = document.getElementById('emoji-picker');
    this.themeToggle = document.getElementById('theme-toggle');
    
    this.init();
  }
  
  init() {
    this.initTheme();
    this.bindEvents();
    this.updateSendButtonState();
  }
  
  bindEvents() {
    // Toggle chat widget
    this.chatButton.addEventListener('click', () => this.toggleChat());
    this.chatClose.addEventListener('click', () => this.toggleChat());
    
    // Theme toggle
    this.themeToggle.addEventListener('click', () => this.toggleTheme());
    
    // Send message events
    this.sendButton.addEventListener('click', () => this.sendMessage());
    this.chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });
    
    // Update send button state based on input
    this.chatInput.addEventListener('input', () => this.updateSendButtonState());
    
    // Emoji functionality
    this.emojiButton.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleEmojiPicker();
    });
    
    // Emoji selection
    document.querySelectorAll('.emoji-option').forEach(emoji => {
      emoji.addEventListener('click', () => this.selectEmoji(emoji.textContent));
    });
    
    // Close emoji picker when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.emojiPicker.contains(e.target) && !this.emojiButton.contains(e.target)) {
        this.emojiPicker.classList.remove('active');
      }
    });
    
    // Close chat when clicking outside (optional)
    document.addEventListener('click', (e) => {
      if (this.isOpen && 
          !this.chatWidget.contains(e.target) && 
          !this.chatButton.contains(e.target)) {
        // Uncomment the line below if you want to close chat when clicking outside
        // this.toggleChat();
      }
    });
  }
  
  toggleChat() {
    this.isOpen = !this.isOpen;
    this.chatWidget.classList.toggle('active', this.isOpen);
    
    if (this.isOpen) {
      this.chatInput.focus();
      this.scrollToBottom();
      // Simulate bot response after opening
      setTimeout(() => this.simulateBotResponse(), 1000);
    } else {
      this.emojiPicker.classList.remove('active');
    }
  }
  
  sendMessage() {
    const message = this.chatInput.value.trim();
    if (!message) return;
    
    this.addMessage(message, 'user');
    this.chatInput.value = '';
    this.updateSendButtonState();
    this.scrollToBottom();
    
    // Simulate bot typing and response
    this.showTypingIndicator();
    setTimeout(() => {
      this.hideTypingIndicator();
      this.simulateBotResponse(message);
    }, 1000 + Math.random() * 2000);
  }
  
  addMessage(content, sender = 'bot') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const time = this.getCurrentTime();
    
    // Create avatar content based on sender
    let avatarContent;
    if (sender === 'bot') {
      avatarContent = '<img src="assets/images/pidimalogo.png" alt="Pidima" class="avatar-img">';
    } else {
      // Enhanced user avatar with initials or icon
      avatarContent = this.getUserAvatar();
    }
    
    messageDiv.innerHTML = `
      <div class="message-avatar">${avatarContent}</div>
      <div class="message-content">
        <p>${this.escapeHtml(content)}</p>
        <span class="message-time">${time}</span>
      </div>
    `;
    
    this.messagesContainer.appendChild(messageDiv);
    this.scrollToBottom();
  }
  
  getUserAvatar() {
    // Generate user initials or use a default icon
    // You can customize this to use actual user data
    const userInitials = 'YOU';
    return userInitials;
  }
  
  showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typing-indicator';
    
    typingDiv.innerHTML = `
      <div class="message-avatar">
        <img src="assets/images/pidimalogo.png" alt="Pidima" class="avatar-img">
      </div>
      <div class="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    
    this.messagesContainer.appendChild(typingDiv);
    this.scrollToBottom();
  }
  
  hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }
  
  simulateBotResponse(userMessage = '') {
    const responses = [
      "Thanks for your message! How can I assist you further?",
      "I'm here to help! What would you like to know?",
      "That's interesting! Tell me more about that.",
      "I understand. Is there anything specific I can help you with?",
      "Great question! Let me think about that for you.",
      "I'm glad you reached out. How can I make your day better?",
      "That sounds important. What would you like me to help you with?",
      "Perfect! I'm ready to assist you with whatever you need."
    ];
    
    // Simple keyword-based responses
    let response;
    if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
      response = "Hello there! It's great to hear from you. How can I help you today?";
    } else if (userMessage.toLowerCase().includes('help')) {
      response = "I'm here to help! You can ask me questions, get support, or just have a friendly conversation. What do you need assistance with?";
    } else if (userMessage.toLowerCase().includes('thank')) {
      response = "You're very welcome! I'm always happy to help. Is there anything else you'd like to know?";
    } else if (userMessage.toLowerCase().includes('bye') || userMessage.toLowerCase().includes('goodbye')) {
      response = "Goodbye! Feel free to reach out anytime you need assistance. Have a wonderful day! 👋";
    } else {
      response = responses[Math.floor(Math.random() * responses.length)];
    }
    
    this.addMessage(response, 'bot');
  }
  
  updateSendButtonState() {
    const hasText = this.chatInput.value.trim().length > 0;
    this.sendButton.disabled = !hasText;
  }
  
  toggleEmojiPicker() {
    this.emojiPicker.classList.toggle('active');
  }
  
  selectEmoji(emoji) {
    const currentValue = this.chatInput.value;
    const cursorPosition = this.chatInput.selectionStart;
    
    const newValue = currentValue.slice(0, cursorPosition) + emoji + currentValue.slice(cursorPosition);
    this.chatInput.value = newValue;
    
    // Set cursor position after emoji
    const newCursorPosition = cursorPosition + emoji.length;
    this.chatInput.setSelectionRange(newCursorPosition, newCursorPosition);
    
    this.chatInput.focus();
    this.updateSendButtonState();
    this.emojiPicker.classList.remove('active');
  }
  
  scrollToBottom() {
    setTimeout(() => {
      this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }, 100);
  }
  
  getCurrentTime() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    
    return `${displayHours}:${displayMinutes} ${ampm}`;
  }
  
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  initTheme() {
    // Load saved theme preference or default to light
    const savedTheme = localStorage.getItem('chat-widget-theme') || 'light';
    this.setTheme(savedTheme);
  }
  
  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }
  
  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('chat-widget-theme', theme);
  }
}

// Initialize chat widget when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ChatWidget();
});

// Add some demo content for testing
document.addEventListener('DOMContentLoaded', () => {
  // Optional: Add a welcome message after a delay
  setTimeout(() => {
    const chatWidget = document.querySelector('.chat-widget');
    if (chatWidget && !chatWidget.classList.contains('active')) {
      // You can add notification badge or pulse effect here
      const chatButton = document.getElementById('chat-button');
      chatButton.style.animation = 'pulse 2s infinite';
    }
  }, 3000);
});

// Add pulse animation for the chat button
const style = document.createElement('style');
style.textContent = `
  @keyframes pulse {
    0% {
      transform: scale(1);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }
    50% {
      transform: scale(1.05);
      box-shadow: 0 6px 25px rgba(102, 126, 234, 0.4);
    }
    100% {
      transform: scale(1);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    }
  }
`;
document.head.appendChild(style);