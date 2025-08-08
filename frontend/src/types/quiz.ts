export interface Answer {
  answer: string;
}

interface Question {
  title: string;
}

export enum QuestionType {
  Boolean = "Boolean",
  Input = "Short text answer",
  Checkbox = "Multiple choice with several correct answers",
}

export interface BooleanQuestion extends Question {
  type: QuestionType.Boolean;

  answers: Answer[];
  rightAnswer: number;
}

export interface InputQuestion extends Question {
  type: QuestionType.Input;

  rightAnswer: string;
}

export interface SelectQuestion extends Question {
  type: QuestionType.Checkbox;

  answers: Answer[];
  rightAnswers: Set<number>;
}

export type QuizQuestion = BooleanQuestion | InputQuestion | SelectQuestion;

export interface FormData {
  title: string;
  questions: QuizQuestion[];
}

export interface BooleanFormData extends FormData {
  questions: BooleanQuestion[];
}

export interface InputFormData extends FormData {
  questions: InputQuestion[];
}

export interface SelectFormData extends FormData {
  questions: SelectQuestion[];
}
