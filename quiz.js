// Application State
let currentState = {
  questions: [],
  currentQuestionIndex: 0,
  scores: { science: 0, commerce: 0, arts: 0, vocational: 0 },
  showResult: false,
  recommendedStream: "",
  selectedOption: null,
  answered: false
};

// Stream Information
const streamInfo = {
  science: {
    color: '#E07A5F',
    bgColor: 'rgba(224, 122, 95, 0.2)',
    description: "You have a natural curiosity about how things work and enjoy exploring the mysteries of our world through research and experimentation.",
    careers: ["Doctor", "Engineer", "Researcher", "Scientist", "Pharmacist", "Lab Technician"],
    traits: ["Analytical thinking", "Problem-solving", "Curiosity", "Attention to detail"],
    icon: `<svg class="icon" viewBox="0 0 24 24"><path d="M9.5 2A1.5 1.5 0 0 0 8 3.5v1.56L6.36 3.85a1 1 0 1 0-.72 1.87L7 6.7V9H4a1 1 0 0 0 0 2h3v2.3l-1.36.98a1 1 0 1 0 1.2 1.6L8 15v1.5A1.5 1.5 0 0 0 9.5 18h5a1.5 1.5 0 0 0 1.5-1.5V15l1.16.88a1 1 0 1 0 1.2-1.6L17 13.3V11h3a1 1 0 0 0 0-2h-3V6.7l1.36-.98a1 1 0 1 0-.72-1.87L16 5.06V3.5A1.5 1.5 0 0 0 14.5 2h-5z"/></svg>`
  },
  commerce: {
    color: '#F2CC8F',
    bgColor: 'rgba(242, 204, 143, 0.2)',
    description: "You have a strong understanding of business concepts and enjoy working with numbers, economics, and organizational systems.",
    careers: ["Accountant", "Business Analyst", "Banker", "Entrepreneur", "Marketing Manager", "Financial Advisor"],
    traits: ["Logical thinking", "Leadership", "Communication", "Strategic planning"],
    icon: `<svg class="icon" viewBox="0 0 24 24"><rect width="16" height="10" x="2" y="3" rx="2"/><path d="m22 12-8.39 9.61c-.16.16-.38.25-.61.25s-.45-.09-.61-.25L8 16H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v6z"/><path d="M6 8h.01"/><path d="M10 8h.01"/></svg>`
  },
  arts: {
    color: '#81B29A',
    bgColor: 'rgba(129, 178, 154, 0.2)',
    description: "You have a creative mind and enjoy expressing yourself through various forms of artistic and literary pursuits.",
    careers: ["Writer", "Artist", "Designer", "Teacher", "Journalist", "Psychologist"],
    traits: ["Creativity", "Critical thinking", "Communication", "Cultural awareness"],
    icon: `<svg class="icon" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
  },
  vocational: {
    color: '#3D405B',
    bgColor: 'rgba(61, 64, 91, 0.2)',
    description: "You prefer hands-on work and practical skills, enjoying careers that involve building, creating, and directly helping people.",
    careers: ["Electrician", "Chef", "Mechanic", "Nurse", "Carpenter", "IT Technician"],
    traits: ["Practical skills", "Problem-solving", "Manual dexterity", "Technical expertise"],
    icon: `<svg class="icon" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
  }
};

// DOM Elements
const elements = {
  loading: document.getElementById('loading'),
  mainApp: document.getElementById('main-app'),
  questionSection: document.getElementById('question-section'),
  resultSection: document.getElementById('result-section'),
  progressText: document.getElementById('progress-text'),
  progressPercentage: document.getElementById('progress-percentage'),
  progressFill: document.getElementById('progress-fill'),
  questionText: document.getElementById('question-text'),
  questionOptions: document.getElementById('question-options'),
  resultContent: document.getElementById('result-content')
};

// Initialize Application
function initializeApp() {
  // Show loading for a brief moment
  setTimeout(() => {
    initializeTest();
    elements.loading.style.display = 'none';
    elements.mainApp.style.display = 'block';
  }, 1000);
}

// Initialize or reset the test
function initializeTest() {
  currentState.questions = getRandomQuestions(10);
  currentState.currentQuestionIndex = 0;
  currentState.scores = { science: 0, commerce: 0, arts: 0, vocational: 0 };
  currentState.showResult = false;
  currentState.recommendedStream = "";
  currentState.selectedOption = null;
  currentState.answered = false;
  
  showQuestionSection();
  updateProgressBar();
  displayCurrentQuestion();
}

// Show question section, hide result section
function showQuestionSection() {
  elements.questionSection.style.display = 'block';
  elements.resultSection.style.display = 'none';
}

// Show result section, hide question section
function showResultSection() {
  elements.questionSection.style.display = 'none';
  elements.resultSection.style.display = 'block';
}

// Update progress bar
function updateProgressBar() {
  const current = currentState.currentQuestionIndex + 1;
  const total = currentState.questions.length;
  const percentage = Math.round((current / total) * 100);
  
  elements.progressText.textContent = `Question ${current} of ${total}`;
  elements.progressPercentage.textContent = `${percentage}% Complete`;
  elements.progressFill.style.width = `${percentage}%`;
}

// Display current question
function displayCurrentQuestion() {
  const question = currentState.questions[currentState.currentQuestionIndex];
  elements.questionText.textContent = question.text;
  
  // Clear previous options
  elements.questionOptions.innerHTML = '';
  
  // Create option buttons
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'option-button';
    button.onclick = () => handleOptionSelect(index);
    
    button.innerHTML = `
      <div class="option-indicator"></div>
      <span style="flex: 1; color: #3D405B;">${option.text}</span>
      <svg class="check-icon icon" viewBox="0 0 24 24" style="display: none;">
        <path d="m9 12 2 2 4-4"/>
        <path d="M21 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/>
        <path d="M3 12c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/>
        <path d="M12 21c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/>
        <path d="M12 3c.552 0 1-.448 1-1s-.448-1-1-1-1 .448-1 1 .448 1 1 1z"/>
      </svg>
    `;
    
    elements.questionOptions.appendChild(button);
  });
  
  // Reset state for new question
  currentState.selectedOption = null;
  currentState.answered = false;
}

// Handle option selection
function handleOptionSelect(optionIndex) {
  if (currentState.answered) return;
  
  // Update visual state
  const buttons = elements.questionOptions.querySelectorAll('.option-button');
  buttons.forEach((btn, index) => {
    if (index === optionIndex) {
      btn.classList.add('selected');
    } else {
      btn.classList.remove('selected');
    }
  });
  
  currentState.selectedOption = optionIndex;
  currentState.answered = true;
  
  // Show answered state
  setTimeout(() => {
    buttons[optionIndex].classList.add('answered');
    buttons[optionIndex].querySelector('.check-icon').style.display = 'block';
    
    // Process the answer after showing feedback
    setTimeout(() => {
      processAnswer(optionIndex);
    }, 600);
  }, 300);
}

// Process the selected answer
function processAnswer(optionIndex) {
  const question = currentState.questions[currentState.currentQuestionIndex];
  const answerScores = question.options[optionIndex].scores;
  
  // Update total scores
  currentState.scores.science += answerScores.science;
  currentState.scores.commerce += answerScores.commerce;
  currentState.scores.arts += answerScores.arts;
  currentState.scores.vocational += answerScores.vocational;
  
  // Check if this was the last question
  if (currentState.currentQuestionIndex + 1 >= currentState.questions.length) {
    // Calculate recommended stream
    const streamEntries = Object.entries(currentState.scores);
    const highestStream = streamEntries.reduce((max, current) => 
      current[1] > max[1] ? current : max
    );
    currentState.recommendedStream = highestStream[0];
    currentState.showResult = true;
    showResult();
  } else {
    // Move to next question
    currentState.currentQuestionIndex++;
    updateProgressBar();
    displayCurrentQuestion();
  }
}

// Show result page
function showResult() {
  showResultSection();
  displayResult();
}

// Display result
function displayResult() {
  const stream = streamInfo[currentState.recommendedStream];
  const streamName = currentState.recommendedStream.charAt(0).toUpperCase() + currentState.recommendedStream.slice(1);
  
  // Calculate percentages for all streams
  const totalScore = Object.values(currentState.scores).reduce((sum, score) => sum + score, 0);
  const percentages = Object.entries(currentState.scores).map(([key, value]) => ({
    stream: key,
    percentage: totalScore > 0 ? Math.round((value / totalScore) * 100) : 0,
    score: value
  })).sort((a, b) => b.percentage - a.percentage);
  
  elements.resultContent.innerHTML = `
    <div class="result-container">
      <!-- Main Result Card -->
      <div class="result-card" style="background-color: ${stream.bgColor};">
        <div class="result-header">
          <div class="result-icon-container" style="background-color: ${stream.color}30;">
            ${stream.icon}
          </div>
          <h2>Your Recommended Stream: ${streamName}</h2>
          <div class="result-badge" style="background-color: ${stream.color}20; color: ${stream.color}; border: 1px solid ${stream.color}40;">
            Best Match for You!
          </div>
        </div>
        
        <p class="result-description">${stream.description}</p>
        
        <div class="result-grid">
          <div>
            <h4 class="result-section-title">Career Opportunities</h4>
            <div class="badges-container">
              ${stream.careers.map(career => 
                `<span class="badge badge-outline" style="border-color: ${stream.color}; color: ${stream.color};">${career}</span>`
              ).join('')}
            </div>
          </div>
          
          <div>
            <h4 class="result-section-title">Your Strengths</h4>
            <div class="badges-container">
              ${stream.traits.map(trait => 
                `<span class="badge badge-secondary" style="background-color: ${stream.color}15; color: ${stream.color};">${trait}</span>`
              ).join('')}
            </div>
          </div>
        </div>
        
        <div class="action-buttons">
          <button class="btn btn-primary" style="background-color: ${stream.color}; color: white;">
            Explore ${streamName} Stream
            <svg class="icon" viewBox="0 0 24 24" style="width: 16px; height: 16px; margin-left: 8px;">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </button>
          <button class="btn btn-outline" onclick="handleRetake()" style="border-color: ${stream.color}; color: ${stream.color};">
            <svg class="icon" viewBox="0 0 24 24" style="width: 16px; height: 16px; margin-right: 8px;">
              <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
              <path d="M21 3v5h-5"/>
              <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
              <path d="M8 16H3v5"/>
            </svg>
            Retake Test
          </button>
        </div>
      </div>
      
      <!-- Score Breakdown -->
      <div class="score-breakdown">
        <h3>Your Score Breakdown</h3>
        <div class="score-grid">
          ${percentages.map(({ stream: streamKey, percentage }) => {
            const streamData = streamInfo[streamKey];
            return `
              <div class="score-item" style="background-color: ${streamData.bgColor};">
                <div class="score-icon" style="color: ${streamData.color};">
                  ${streamData.icon}
                </div>
                <div class="score-name">${streamKey}</div>
                <div class="score-percentage" style="color: ${streamData.color};">${percentage}%</div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

// Handle retake button
function handleRetake() {
  initializeTest();
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);