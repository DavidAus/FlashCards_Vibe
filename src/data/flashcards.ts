export interface QuizOption {
  type: 'multiple-choice' | 'fill-in-the-blank';
  options?: string[]; // For multiple choice
}

export interface Flashcard {
  id: string;
  category: 'animals' | 'food' | 'verbs';
  spanish: string;
  english: string;
  quiz: QuizOption;
}

export const flashcards: Flashcard[] = [
  // Animals
  {
    id: 'a1',
    category: 'animals',
    spanish: 'el gato',
    english: 'the cat',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the cat', 'the bird', 'the mouse']
    }
  },
  {
    id: 'a2',
    category: 'animals',
    spanish: 'el perro',
    english: 'the dog',
    quiz: {
      type: 'multiple-choice',
      options: ['the dog', 'the cow', 'the cat', 'the horse']
    }
  },
  {
    id: 'a3',
    category: 'animals',
    spanish: 'el pájaro',
    english: 'the bird',
    quiz: {
      type: 'multiple-choice',
      options: ['the fish', 'the bird', 'the lion', 'the bear']
    }
  },
  // Food
  {
    id: 'f1',
    category: 'food',
    spanish: 'la manzana',
    english: 'the apple',
    quiz: {
      type: 'multiple-choice',
      options: ['the banana', 'the apple', 'the orange', 'the grape']
    }
  },
  {
    id: 'f2',
    category: 'food',
    spanish: 'el pan',
    english: 'the bread',
    quiz: {
      type: 'multiple-choice',
      options: ['the water', 'the bread', 'the milk', 'the cheese']
    }
  },
  {
    id: 'f3',
    category: 'food',
    spanish: 'la leche',
    english: 'the milk',
    quiz: {
      type: 'multiple-choice',
      options: ['the milk', 'the juice', 'the coffee', 'the tea']
    }
  },
  // Verbs
  {
    id: 'v1',
    category: 'verbs',
    spanish: 'hablar',
    english: 'to speak',
    quiz: {
      type: 'multiple-choice',
      options: ['to eat', 'to speak', 'to sleep', 'to run']
    }
  },
  {
    id: 'v2',
    category: 'verbs',
    spanish: 'comer',
    english: 'to eat',
    quiz: {
      type: 'multiple-choice',
      options: ['to drink', 'to eat', 'to walk', 'to jump']
    }
  },
  {
    id: 'v3',
    category: 'verbs',
    spanish: 'vivir',
    english: 'to live',
    quiz: {
      type: 'multiple-choice',
      options: ['to die', 'to live', 'to sing', 'to dance']
    }
  }
];

