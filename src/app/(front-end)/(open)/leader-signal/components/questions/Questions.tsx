// components/questions/Questions.tsx
import CustomAnimation from '@/app/components/customAnimation';
import styles from './question.module.scss';

interface AnswerOption {
    _id: string;
    value: number;
    labelBold: string;
    labelNormal: string;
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

interface QuestionsProps {
    questions: Question[];
    selectedAnswers: Record<string, number>;
    onAnswerChange: (questionId: string, score: number) => void;
}

export default function Questions({ questions, selectedAnswers, onAnswerChange }: QuestionsProps) {
    return (
        <div className={styles.bsQuestion}>
            {questions.map((q, index) => {
                const questionNumber = '0' + (index + 1); // Assuming questions are 1-indexed for display
                console.log(questions, "questions in question component");
                return (
                    // <CustomAnimation key={q._id} delay={index * 0.1}>
                        <div 
                            key={q._id} 
                            id={`question-${index}`}
                            className={styles.questionCard}
                        >
                            <div className={styles.questionHeader}>
                                <span className={styles.questionNumber}>{questionNumber}</span>
                                <div className={styles.questionWrap}>
                                    <h3 className={styles.questionTitle}>{q.questionText}</h3>
                                    <p className={styles.questionDescrioption}>{q.description}</p>
                                </div>
                            </div>
                            <div className={styles.questionAnswerOptions}>
                                {q.answerOptions
                                    .sort((a, b) => a.order - b.order)
                                    .map((option, index) => {
                                        const optionNumber = index + 1;
                                        return (
                                            <div 
                                                key={option._id} 
                                                className={`${styles.option} ${optionNumber === 1 ? styles.optionFirst : optionNumber === 2 ? styles.optionSecond : optionNumber === 3 ? styles.optionThird : optionNumber === 4 ? styles.optionFourth : optionNumber === 5 ? styles.optionFifth :  ''}`}
                                            >
                                                <input 
                                                    type="radio" 
                                                    name={q._id} 
                                                    value={option.value} 
                                                    checked={selectedAnswers[q._id] === option.value}
                                                    onChange={() => onAnswerChange(q._id, option.value)}
                                                    id={option._id}
                                                    className={styles.optionInput}
                                                />
                                                <label htmlFor={option._id} className={styles.optionLabel}>
                                                    <span className={styles.optionNumber}>{optionNumber}</span>
                                                    <span className={styles.optionTitle}>
                                                        <span className='cm-bold cm-line-break'>{option?.labelBold}</span>
                                                        {option?.labelNormal}
                                                    </span>
                                                    <span className={styles.optionIcon}></span>
                                                </label>
                                            </div>
                                        )
                                    })}
                            </div>
                        </div>
                    // </CustomAnimation>
                )
            })}
        </div>
    );
}