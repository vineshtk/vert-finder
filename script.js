// Personality Quiz Application
class PersonalityQuiz {
  constructor() {
    this.currentQuestionIndex = 0;
    this.answers = [];
    this.scores = {
      introvert: 0,
      extrovert: 0,
      ambivert: 0,
      otrovert: 0,
    };

    this.questions = [
      {
        text: "In social situations, you prefer to:",
        answers: [
          {
            text: "Stay in the background and observe",
            type: "introvert",
            weight: 2,
          },
          { text: "Be the center of attention", type: "extrovert", weight: 2 },
          {
            text: "Sometimes lead, sometimes follow",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Adapt based on who else is there",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When you need to recharge, you:",
        answers: [
          {
            text: "Spend time alone with a book or hobby",
            type: "introvert",
            weight: 3,
          },
          {
            text: "Call friends or go to a social event",
            type: "extrovert",
            weight: 3,
          },
          {
            text: "Sometimes alone, sometimes with others",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Depends on what drained me in the first place",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "At a party, you're most likely to:",
        answers: [
          {
            text: "Find a quiet corner with one or two people",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Work the room and meet new people",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Mix between groups and quiet conversations",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Gauge the vibe and adjust accordingly",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When making decisions, you:",
        answers: [
          {
            text: "Need time to think it through privately",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Like to talk it out with others",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Sometimes think alone, sometimes discuss",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Consider the context and who's involved",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your ideal weekend involves:",
        answers: [
          {
            text: "Staying home with personal projects",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Multiple social activities with friends",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "A balance of alone time and social time",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Whatever feels right at the moment",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "In group projects, you typically:",
        answers: [
          {
            text: "Prefer to work independently on your part",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Enjoy brainstorming and collaborating",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Can do either, depending on the project",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Adapt your style to the team dynamics",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When you're stressed, you tend to:",
        answers: [
          {
            text: "Withdraw and process internally",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Seek support from friends and family",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Sometimes isolate, sometimes reach out",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Respond based on the source of stress",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your communication style is:",
        answers: [
          { text: "Thoughtful and deliberate", type: "introvert", weight: 2 },
          { text: "Expressive and spontaneous", type: "extrovert", weight: 2 },
          {
            text: "Varies with my mood and energy",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Adapts to the person I'm talking to",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When entering a new environment, you:",
        answers: [
          {
            text: "Take time to observe before engaging",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Jump in and start meeting people",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Sometimes confident, sometimes cautious",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Read the room and respond appropriately",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your energy levels throughout the day:",
        answers: [
          {
            text: "Stay fairly consistent, prefer routine",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Peak during social interactions",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Fluctuate naturally between high and low",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Depend on the situations I encounter",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When learning something new, you prefer to:",
        answers: [
          {
            text: "Study independently with written materials",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Learn through discussion and group activities",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Use a mix of individual and group learning",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Choose based on the subject and teacher",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your social battery:",
        answers: [
          {
            text: "Drains quickly in social situations",
            type: "introvert",
            weight: 3,
          },
          {
            text: "Gets charged by social interactions",
            type: "extrovert",
            weight: 3,
          },
          {
            text: "Sometimes drains, sometimes charges",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Depends on the quality of interactions",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "In conversations, you:",
        answers: [
          { text: "Listen more than you speak", type: "introvert", weight: 2 },
          { text: "Speak more than you listen", type: "extrovert", weight: 2 },
          {
            text: "Balance listening and speaking",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Match the energy of the other person",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your approach to networking:",
        answers: [
          {
            text: "Prefer deep connections over many contacts",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Enjoy meeting lots of new people",
            type: "extrovert",
            weight: 2,
          },
          { text: "Value both depth and breadth", type: "ambivert", weight: 2 },
          {
            text: "Network based on specific goals or contexts",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When you disagree with someone, you:",
        answers: [
          {
            text: "Need time to formulate your response",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Comfortable discussing it immediately",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Sometimes speak up, sometimes stay quiet",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Consider the relationship and setting first",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your ideal work environment is:",
        answers: [
          {
            text: "Quiet space with minimal interruptions",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Open, collaborative space with team energy",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Flexible space that can be quiet or social",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Varies based on the project and team",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When facing a problem, you first:",
        answers: [
          {
            text: "Reflect and analyze it thoroughly",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Discuss it with others for input",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Sometimes think alone, sometimes ask others",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Consider who might best help with this type of problem",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your relationship with small talk:",
        answers: [
          {
            text: "Find it draining and prefer deeper topics",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Enjoy it as a way to connect with others",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Tolerate it but prefer meaningful conversation",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Depends on the person and situation",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "When you have free time, you're drawn to:",
        answers: [
          {
            text: "Solitary activities like reading or crafts",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Social activities with friends or family",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "A mix of solo and social activities",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Whatever matches your current mood and energy",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
      {
        text: "Your social preferences are:",
        answers: [
          {
            text: "Consistently favor smaller, quieter gatherings",
            type: "introvert",
            weight: 2,
          },
          {
            text: "Consistently enjoy larger, more energetic events",
            type: "extrovert",
            weight: 2,
          },
          {
            text: "Naturally shift between different social preferences",
            type: "ambivert",
            weight: 2,
          },
          {
            text: "Highly dependent on context and circumstances",
            type: "otrovert",
            weight: 2,
          },
        ],
      },
    ];

    this.personalityTypes = {
      introvert: {
        name: "Introvert",
        icon: "🧘",
        description:
          "You are energized by solitude and prefer depth over breadth in relationships. You think before you speak and find large groups draining. Your rich inner world and thoughtful nature are your strengths.",
        traits: [
          { name: "Reflective", description: "You think deeply before acting" },
          { name: "Independent", description: "You work well on your own" },
          { name: "Thoughtful", description: "You consider others' feelings" },
          { name: "Focused", description: "You concentrate deeply on tasks" },
        ],
      },
      extrovert: {
        name: "Extrovert",
        icon: "🎉",
        description:
          "You gain energy from social interactions and external stimulation. You think out loud and are comfortable being the center of attention. Your enthusiasm and social skills are natural strengths.",
        traits: [
          { name: "Outgoing", description: "You enjoy meeting new people" },
          { name: "Energetic", description: "You bring enthusiasm to groups" },
          {
            name: "Expressive",
            description: "You communicate openly and directly",
          },
          {
            name: "Adaptable",
            description: "You thrive in dynamic environments",
          },
        ],
      },
      ambivert: {
        name: "Ambivert",
        icon: "⚖️",
        description:
          "You have a natural balance between introversion and extroversion. You can be social or solitary depending on your mood and energy levels. Your flexibility and adaptability are key strengths.",
        traits: [
          {
            name: "Balanced",
            description: "You enjoy both solitude and socializing",
          },
          {
            name: "Flexible",
            description: "You adapt to different situations",
          },
          { name: "Moderate", description: "You avoid extremes in behavior" },
          { name: "Intuitive", description: "You read situations well" },
        ],
      },
      otrovert: {
        name: "Otrovert",
        icon: "🎭",
        description:
          "Your social behavior is highly context-dependent. You read situations and adapt your personality accordingly. You're like a social chameleon, able to be introverted or extroverted based on the circumstances.",
        traits: [
          { name: "Contextual", description: "You adapt based on situations" },
          { name: "Perceptive", description: "You read social cues well" },
          {
            name: "Strategic",
            description: "You choose your behavior consciously",
          },
          {
            name: "Versatile",
            description: "You can play different social roles",
          },
        ],
      },
    };

    this.initializeEventListeners();
  }

  initializeEventListeners() {
    // Start quiz button
    document.getElementById("start-quiz-btn").addEventListener("click", () => {
      this.startQuiz();
    });

    // Navigation buttons
    document.getElementById("prev-btn").addEventListener("click", () => {
      this.previousQuestion();
    });

    document.getElementById("next-btn").addEventListener("click", () => {
      this.nextQuestion();
    });

    // Restart button
    document.getElementById("restart-btn").addEventListener("click", () => {
      this.resetQuiz();
    });
  }

  startQuiz() {
    this.showScreen("quiz-screen");
    this.displayQuestion();
  }

  showScreen(screenId) {
    document.querySelectorAll(".screen").forEach((screen) => {
      screen.classList.add("hidden");
    });
    document.getElementById(screenId).classList.remove("hidden");
  }

  displayQuestion() {
    const question = this.questions[this.currentQuestionIndex];
    const questionText = document.getElementById("question-text");
    const answersContainer = document.getElementById("answers-container");
    const questionCounter = document.getElementById("question-counter");
    const progressFill = document.getElementById("progress-fill");

    // Update question text
    questionText.textContent = question.text;

    // Update progress
    const progress =
      ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    questionCounter.textContent = `Question ${
      this.currentQuestionIndex + 1
    } of ${this.questions.length}`;

    // Clear previous answers
    answersContainer.innerHTML = "";

    // Create answer options
    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer-option";
      button.textContent = answer.text;
      button.setAttribute("data-index", index);

      // Check if this answer was previously selected
      if (this.answers[this.currentQuestionIndex] === index) {
        button.classList.add("selected");
      }

      button.addEventListener("click", () => {
        this.selectAnswer(index);
      });

      answersContainer.appendChild(button);
    });

    // Update navigation buttons
    this.updateNavigationButtons();
  }

  selectAnswer(answerIndex) {
    // Remove previous selection
    document.querySelectorAll(".answer-option").forEach((option) => {
      option.classList.remove("selected");
    });

    // Add selection to clicked option
    document
      .querySelector(`[data-index="${answerIndex}"]`)
      .classList.add("selected");

    // Store the answer
    this.answers[this.currentQuestionIndex] = answerIndex;

    // Update navigation buttons
    this.updateNavigationButtons();
  }

  updateNavigationButtons() {
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    // Previous button
    prevBtn.disabled = this.currentQuestionIndex === 0;

    // Next button
    const hasAnswer = this.answers[this.currentQuestionIndex] !== undefined;
    nextBtn.disabled = !hasAnswer;

    // Update next button text for last question
    if (this.currentQuestionIndex === this.questions.length - 1) {
      nextBtn.textContent = "See Results";
    } else {
      nextBtn.textContent = "Next";
    }
  }

  previousQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
      this.displayQuestion();
    }
  }

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      this.displayQuestion();
    } else {
      this.calculateResults();
      this.showResults();
    }
  }

  calculateResults() {
    // Reset scores
    this.scores = {
      introvert: 0,
      extrovert: 0,
      ambivert: 0,
      otrovert: 0,
    };

    // Calculate scores based on answers
    this.answers.forEach((answerIndex, questionIndex) => {
      if (answerIndex !== undefined) {
        const question = this.questions[questionIndex];
        const selectedAnswer = question.answers[answerIndex];
        this.scores[selectedAnswer.type] += selectedAnswer.weight;
      }
    });

    // Normalize scores to percentages
    const totalScore = Object.values(this.scores).reduce(
      (sum, score) => sum + score,
      0
    );
    Object.keys(this.scores).forEach((type) => {
      this.scores[type] = Math.round((this.scores[type] / totalScore) * 100);
    });
  }

  showResults() {
    // Determine primary personality type
    const primaryType = Object.keys(this.scores).reduce((a, b) =>
      this.scores[a] > this.scores[b] ? a : b
    );

    const personalityData = this.personalityTypes[primaryType];

    // Update result display
    document.getElementById("personality-icon").textContent =
      personalityData.icon;
    document.getElementById("personality-type").textContent =
      personalityData.name;
    document.getElementById("personality-description").textContent =
      personalityData.description;

    // Display traits
    const traitsContainer = document.getElementById("personality-traits");
    traitsContainer.innerHTML = "";
    personalityData.traits.forEach((trait) => {
      const traitElement = document.createElement("div");
      traitElement.className = "trait";
      traitElement.innerHTML = `
                <strong>${trait.name}</strong>
                ${trait.description}
            `;
      traitsContainer.appendChild(traitElement);
    });

    // Display score breakdown
    const scoreDetails = document.getElementById("score-details");
    scoreDetails.innerHTML = "";
    Object.keys(this.scores).forEach((type) => {
      const scoreItem = document.createElement("div");
      scoreItem.className = "score-item";
      scoreItem.innerHTML = `
                <div class="score-label">${this.personalityTypes[type].name}</div>
                <div class="score-value">${this.scores[type]}%</div>
                <div class="score-bar">
                    <div class="score-fill" style="width: ${this.scores[type]}%"></div>
                </div>
            `;
      scoreDetails.appendChild(scoreItem);
    });

    this.showScreen("results-screen");
  }

  resetQuiz() {
    this.currentQuestionIndex = 0;
    this.answers = [];
    this.scores = {
      introvert: 0,
      extrovert: 0,
      ambivert: 0,
      otrovert: 0,
    };
    this.showScreen("welcome-screen");
  }
}

// Initialize the quiz when the page loads
document.addEventListener("DOMContentLoaded", () => {
  new PersonalityQuiz();
});
