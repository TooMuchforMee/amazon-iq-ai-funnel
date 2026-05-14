export interface Question {
  id: string;
  text: string;
  options: string[];
}

export type QuizState = Record<string, string>;

export const getNextQuestion = (
  currentQuestionIndex: number,
  answers: QuizState
): Question | null => {
  const qId = `q${currentQuestionIndex + 1}`;

  switch (qId) {
    case 'q1':
      return {
        id: 'q1',
        text: 'How often do you shop online?',
        options: ['Daily', 'Weekly', 'Monthly', 'Rarely'],
      };
    case 'q2':
      return {
        id: 'q2',
        text: 'What matters most to you when shopping?',
        options: ['Fast delivery', 'Best price', 'Wide selection', 'Quality'],
      };
    case 'q3':
      return {
        id: 'q3',
        text: 'Which digital service do you use most?',
        options: ['Streaming video', 'Music', 'E-books', 'None much'],
      };
    case 'q4':
      if (answers['q3'] === 'Streaming video') {
        return {
          id: 'q4',
          text: 'What content do you love most?',
          options: ['Movies & TV', 'Live sports', 'Original series', 'Documentaries'],
        };
      } else if (answers['q3'] === 'Music') {
        return {
          id: 'q4',
          text: 'How do you discover music?',
          options: ['Playlists', 'Artist radio', 'Charts', 'Recommendations'],
        };
      } else {
        return {
          id: 'q4',
          text: 'What type of content would you explore?',
          options: ['Audiobooks', 'Podcasts', 'E-books', 'Online courses'],
        };
      }
    case 'q5':
      return {
        id: 'q5',
        text: 'Are you interested in smart home technology?',
        options: ['Already have it', 'Very interested', 'Somewhat', 'Not really'],
      };
    case 'q6':
      if (['Already have it', 'Very interested', 'Somewhat'].includes(answers['q5'] || '')) {
        return {
          id: 'q6',
          text: 'Which smart home feature excites you most?',
          options: ['Voice control', 'Security cameras', 'Smart lighting', 'Energy savings'],
        };
      } else {
        return {
          id: 'q6',
          text: "What's your primary use of technology at home?",
          options: ['Entertainment', 'Work/study', 'Communication', 'Shopping'],
        };
      }
    case 'q7':
      return {
        id: 'q7',
        text: 'How tech-savvy are you?',
        options: ['Early adopter', 'Fairly comfortable', 'Learning still', 'Prefer simple things'],
      };
    case 'q8':
      if (answers['q7'] === 'Early adopter') {
        return {
          id: 'q8',
          text: 'What tech area interests you most?',
          options: ['Cloud computing', 'AI & ML', 'IoT devices', 'Developer tools'],
        };
      } else {
        return {
          id: 'q8',
          text: 'What online activity do you do most?',
          options: ['Shopping', 'Streaming', 'Reading', 'Gaming'],
        };
      }
    case 'q9':
      return {
        id: 'q9',
        text: 'Do you run or work for a business?',
        options: ['Yes, my own business', 'Yes, employed', 'Side hustle', 'No, personal use'],
      };
    case 'q10':
      if (['Yes, my own business', 'Side hustle'].includes(answers['q9'] || '')) {
        return {
          id: 'q10',
          text: 'What business tools interest you?',
          options: ['Cloud storage', 'Website hosting', 'Analytics', 'Payment processing'],
        };
      } else {
        return {
          id: 'q10',
          text: 'Which ecosystem best fits your lifestyle?',
          options: ['Entertainment first', 'Smart home', 'Reading & learning', 'Everything digital'],
        };
      }
    default:
      return null;
  }
};
