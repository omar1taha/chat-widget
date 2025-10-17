# Chat Widget - Intercom-Style Interface

A modern, responsive chat widget built with vanilla HTML, CSS, and JavaScript, featuring a floating popup window similar to Intercom's design.

## 🎨 Design Decisions

### **Visual Design**
- **Purple gradient theme** (`#667eea` to `#764ba2`) for modern, professional appearance
- **Dark/Light theme toggle** with comprehensive theming system and persistence
- **Intercom-inspired layout** with floating button and slide-up animation
- **Circular avatars** with Pidima logo for bot messages and "YOU" text for user messages
- **Clean typography** using system fonts for cross-platform consistency
- **Subtle shadows and transitions** for polished user experience

### **User Experience**
- **Floating action button** positioned bottom-right for accessibility
- **Auto-focus input** when chat opens for immediate typing
- **Smooth animations** (slide-in, fade effects) for engaging interactions
- **Emoji picker** with popular emojis for enhanced communication
- **Typing indicators** with animated dots to simulate real conversation
- **Auto-scroll** to latest messages for conversation flow

### **Technical Architecture**
- **Vanilla JavaScript** for zero dependencies and fast loading
- **CSS Grid/Flexbox** for responsive layout without frameworks
- **CSS Variables system** for dynamic theming and maintainability
- **localStorage integration** for persistent user preferences
- **Event-driven design** with proper cleanup and memory management
- **Modular CSS** with clear separation of concerns
- **Mobile-first responsive** design for all screen sizes


<img width="426" height="776" alt="Screenshot 2025-10-17 at 1 00 11 PM" src="https://github.com/user-attachments/assets/d192a95a-f743-4f7a-b8c7-126db6542a5c" />
<img width="426" height="718" alt="Screenshot 2025-10-17 at 1 00 21 PM" src="https://github.com/user-attachments/assets/99b3ec18-62aa-4506-b60f-964d1d7e4a0c" />


## 🔧 Assumptions & Use Cases

### **Primary Use Case**
- **Customer support widget** for websites needing instant help functionality
- **Lead generation** through conversational interface
- **Information gathering** with smart keyword-based responses

### **User Behavior Assumptions**
- Users expect **immediate response** (simulated with 1-3 second delays)
- Users want **visual feedback** (typing indicators, button states)
- Users need **mobile accessibility** (responsive design priority)
- Users prefer **familiar patterns** (Intercom-style interactions)

### **Technical Assumptions**
- **Modern browser support** (ES6+ features used)
- **Static deployment** (no backend integration required)
- **Pidima branding** integration with company logo
- **Lightweight performance** requirements (minimal dependencies)

### **Content Strategy**
- **Keyword-based responses** for common queries (hello, help, thanks, bye)
- **Friendly, conversational tone** in automated responses
- **Time-stamped messages** for context and professionalism
- **Emoji support** for modern communication expectations

## 📁 File Structure

```
chat-widget/
├── index.html          # Main HTML structure
├── style.css           # Complete styling and animations
├── script.js           # Chat functionality and interactions
├── assets/
│   └── images/
│       └── pidimalogo.png  # Company logo for bot avatar
└── README.md           # This documentation
```

## 🚀 Features

- ✅ Floating chat button with pulse animation
- ✅ Slide-up chat container with close functionality
- ✅ **Dark/Light theme toggle** with instant switching
- ✅ **Theme persistence** via localStorage
- ✅ Scrollable message area with custom scrollbar
- ✅ Input bar with emoji picker and send button
- ✅ Real-time typing indicators
- ✅ Smart keyword-based bot responses
- ✅ Mobile-responsive design
- ✅ Pidima logo integration
- ✅ Professional avatar styling


## 🎯 Future Enhancements

- **Backend integration** for real human support
- **File upload** functionality
- **Message history** persistence
- **Multi-language** support
- **Analytics tracking** for user interactions
- **Custom themes** for different brands

---

*Built with ❤️ using vanilla web technologies for maximum compatibility and performance.*
