// Career database with comprehensive responses
const careerDatabase = {
    // Stream-based careers
    commerce: {
        keywords: ["commerce", "ca", "cs", "chartered accountant", "company secretary", "business", "finance", "accounting", "banking", "economics", "bcom", "b.com"],
        response: "Great choice! 🎯 After Commerce, you have amazing options:\n\n💼 **Professional Courses:** CA, CS, CMA, ACCA\n📊 **Business:** MBA, BBA, Finance, Marketing\n🏦 **Banking:** Bank PO, Financial Analyst\n💰 **Economics:** Economic Research, Policy Analysis\n🚀 **Entrepreneurship:** Start your own business\n\nWhat interests you most - numbers, business strategy, or working with people?"
    },
    
    science: {
        keywords: ["science", "pcm", "pcb", "physics", "chemistry", "biology", "maths", "mathematics", "medical", "engineering", "doctor", "engineer"],
        response: "Science opens endless possibilities! 🔬\n\n🏥 **Medical:** MBBS, BDS, BAMS, Nursing, Pharmacy\n⚙️ **Engineering:** Computer, Mechanical, Civil, Electrical\n🧪 **Research:** Pure Sciences, R&D, Lab Technology\n🌱 **Agriculture:** B.Sc Agriculture, Forestry\n💊 **Paramedical:** Physiotherapy, Radiology\n\nWhich field excites you more - healing people, building things, or discovering new knowledge?"
    },
    
    arts: {
        keywords: ["arts", "humanities", "history", "geography", "political science", "sociology", "psychology", "literature", "language", "philosophy"],
        response: "Arts/Humanities offers diverse paths! 🎭\n\n🧠 **Psychology:** Counseling, Clinical Psychology\n⚖️ **Law:** LLB, Judicial Services, Corporate Law\n📰 **Media:** Journalism, Mass Communication\n🏛️ **Civil Services:** IAS, IPS, IFS\n🎨 **Creative:** Fine Arts, Theater, Writing\n📚 **Education:** Teaching, Research\n\nWhat aspect of human society interests you most?"
    },
    
    // Career-specific queries
    design: {
        keywords: ["design", "designer", "creative", "art", "graphic", "ui", "ux", "fashion", "interior", "product design"],
        response: "How exciting! 🎨 Design is a booming field:\n\n💻 **Digital:** UI/UX Design, Graphic Design, Web Design\n👗 **Fashion:** Fashion Design, Textile Design\n🏠 **Interior:** Interior Design, Architecture\n📱 **Product:** Industrial Design, Product Development\n🎬 **Media:** Animation, Game Design, VFX\n\nStart building a portfolio and learn design tools like Adobe Creative Suite, Figma, or Sketch!"
    },
    
    technology: {
        keywords: ["technology", "tech", "computer", "programming", "coding", "software", "app", "website", "it", "data science", "ai", "machine learning"],
        response: "Tech is the future! 💻\n\n👨‍💻 **Development:** Software Engineer, Web Developer, App Developer\n📊 **Data:** Data Scientist, Data Analyst, Business Intelligence\n🤖 **AI/ML:** Machine Learning Engineer, AI Specialist\n🔐 **Security:** Cybersecurity, Ethical Hacking\n☁️ **Cloud:** Cloud Architect, DevOps Engineer\n📱 **Mobile:** iOS/Android Developer\n\nWhich tech area excites you most?"
    },
    
    // Stream switching
    switching: {
        keywords: ["switch", "change", "from", "to", "different stream", "change stream", "move from"],
        response: "Absolutely! 🔄 Stream switching is totally possible:\n\n✅ **Options Available:**\n• Bridge courses for easier transition\n• Foundation programs\n• Direct admission based on interest\n• Diploma courses as stepping stones\n\n📋 **Popular Switches:**\n• Science → Design/Arts/Commerce\n• Commerce → Creative fields\n• Arts → Media/Psychology/Law\n\n💡 **Tip:** Focus on your interests and skills rather than what others expect!"
    },
    
    // No entrance exam careers
    noExam: {
        keywords: ["no entrance", "no exam", "without exam", "no test", "direct admission", "skill based"],
        response: "Perfect! 🎯 Many great careers don't require entrance exams:\n\n💻 **Digital Skills:** Content Writing, Digital Marketing, Social Media\n🎨 **Creative:** Photography, Graphic Design, Video Editing\n📱 **Online:** Blogging, YouTube, E-commerce\n🏢 **Business:** Sales, Customer Service, HR\n🛠️ **Practical:** Cooking, Beauty, Fitness Training\n\nSkills and passion matter more than exam scores here!"
    },
    
    // Specific career queries
    doctor: {
        keywords: ["doctor", "medical", "mbbs", "medicine", "physician", "surgeon", "healthcare"],
        response: "Medicine is a noble profession! 👨‍⚕️\n\n🏥 **MBBS Path:** NEET → 5.5 years MBBS → Internship → Practice/Specialization\n🦷 **Dental:** BDS via NEET\n💊 **Alternative:** BAMS (Ayurveda), BHMS (Homeopathy)\n🧬 **Allied:** Nursing, Pharmacy, Physiotherapy, Lab Technology\n\n⚠️ **Reality Check:** High competition, long study period, but very rewarding!"
    },
    
    engineer: {
        keywords: ["engineer", "engineering", "jee", "technical", "computer engineer", "mechanical", "civil"],
        response: "Engineering opens many doors! ⚙️\n\n💻 **Computer:** Software, AI, Cybersecurity\n🏗️ **Civil:** Construction, Urban Planning\n⚡ **Electrical:** Power Systems, Electronics\n🔧 **Mechanical:** Manufacturing, Automotive\n🧪 **Chemical:** Process Engineering, Pharmaceuticals\n\n📈 **Career Growth:** Technical roles, Management, Entrepreneurship!"
    },
    
    teacher: {
        keywords: ["teacher", "teaching", "education", "professor", "instructor", "tutor"],
        response: "Teaching is incredibly rewarding! 👨‍🏫\n\n🎓 **Paths:**\n• B.Ed after graduation for school teaching\n• M.Ed for higher positions\n• PhD for college/university teaching\n• Diploma courses for specific subjects\n\n🌟 **Opportunities:** Schools, Colleges, Online Teaching, Private Tutoring, Educational Content Creation"
    },
    
    // Greetings and general
    greeting: {
        keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening"],
        response: "Hello there! 👋 I'm so glad you're here! I'm your Career Guide, ready to help you explore amazing career possibilities. What would you like to know about your future path? ✨"
    },
    
    thanks: {
        keywords: ["thank", "thanks", "appreciate", "helpful"],
        response: "You're so welcome! 😊 I'm here to help you succeed. Feel free to ask me anything else about careers, courses, or your future plans. You've got this! 🌟"
    }
};

// Function to get bot response based on user message
function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase().trim();
    
    // Check each category in the database
    for (const [category, data] of Object.entries(careerDatabase)) {
        if (data.keywords.some(keyword => message.includes(keyword))) {
            return data.response;
        }
    }
    
    // Enhanced fallback responses based on question patterns
    if (message.includes("?")) {
        if (message.includes("how") && (message.includes("become") || message.includes("start"))) {
            return "Great question! 🎯 To help you better, could you tell me which specific career or field you're interested in? For example: doctor, engineer, designer, teacher, or something else? I'll give you a detailed roadmap! ✨";
        }
        
        if (message.includes("what") && (message.includes("career") || message.includes("job"))) {
            return "Excellent question! 🌟 To suggest the best careers for you, I'd love to know:\n\n📚 What's your current stream? (Science/Commerce/Arts)\n❤️ What subjects or activities do you enjoy?\n💭 Do you prefer working with people, technology, or creative projects?\n\nTell me a bit about yourself!";
        }
        
        if (message.includes("which") && (message.includes("better") || message.includes("best"))) {
            return "That's a thoughtful question! 🤔 The 'best' career depends on YOUR interests, skills, and values. Could you share:\n\n• What you're passionate about?\n• Your current academic background?\n• What kind of work environment you prefer?\n\nI'll help you find what's best for YOU! 💫";
        }
    }
    
    // General fallback
    return "That's an interesting question! 🌟 I'm here to help you explore careers, understand different educational paths, and plan your future. \n\nTry asking me about:\n• Specific careers (doctor, engineer, designer, etc.)\n• Educational streams (Science, Commerce, Arts)\n• Career switching options\n• Courses and exams\n\nWhat would you like to explore? ✨";
}

// Utility function to format current time
function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Export for use in main.js
window.ChatBot = {
    getBotResponse,
    getCurrentTime
};