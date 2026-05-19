export interface AnswerOption {
    _id: string;
    value: number;
    labelNormal: string;
    labelBold: string;
    order: number;
}

export interface Question {
    _id: string;
    questionText: string;
    description: string;
    answerOptions: AnswerOption[];
    order: number;
    isRequired: boolean;
    isActive: boolean;
}

export interface QuestionsProps {
    questions: Question[];
}