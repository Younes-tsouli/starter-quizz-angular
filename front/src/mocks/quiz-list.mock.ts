import { Quiz } from '../models/quiz.model';
import { Question } from '../models/question.model';

export const QUESTION_ACTOR: Question = {
    label: 'Jean Gabin a joué dans...',
    answers: [
        {
            value: 'Les tuches II',
            isCorrect: false,
        },
        {
            value: 'La grande illusion',
            isCorrect: true,
        }
    ]
};

export const QUESTION_FRUIT: Question = {
    label : 'trouve le fuit',
    answers : [
    {
        value: "pomme mais de terre",
        isCorrect: false
    },
    {
        value: "dinausor",
        isCorrect: false
    }, 
    {
        value: "kiwi",
        isCorrect: true
    }
    ]    
}

export const QUESTION_LEGUME: Question = {
    label : 'trouve le legume',
    answers : [
    {
        value: "pomme",
        isCorrect: false
    },
    {
        value: "eau",
        isCorrect: false
    }, 
    {
        value: "kiwi",
        isCorrect: false
    },
    {
        value: 'patate',
        isCorrect: true
    }
]    
}

export const QUESTION_SPORT : Question = {
    label: "le foot est un sport ...",
    answers : [
        {
            value: "individuel",
            isCorrect : false
        },
        {
            value: 'collectif',
            isCorrect : true
        }
    ]
}

export const QUIZ_LIST: Quiz[] = [
    {
        name: 'Les Acteurs', // What's happening if I change this value..?
        theme: 'actor',
        questions: [QUESTION_ACTOR],
    },
    {
        name: 'Les Sports',
        theme: 'sports',
        questions: [QUESTION_SPORT],
    },
    {
        name: "Nourritures",
        theme: 'cuisine',
        questions: [QUESTION_FRUIT, QUESTION_LEGUME]
    }
];
