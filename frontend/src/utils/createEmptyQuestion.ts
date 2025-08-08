import { createEmptyAnswer } from "./createEmptyAnswer";

import {
  BooleanQuestion,
  InputQuestion,
  QuestionType,
  SelectQuestion,
} from "@/types/quiz";

export function createEmptyBooleanQuestion(): BooleanQuestion {
  return {
    title: "",
    type: QuestionType.Boolean,
    answers: [createEmptyAnswer()],
    rightAnswer: 0,
  };
}

export function createEmptyInputQuestion(): InputQuestion {
  return {
    title: "",
    type: QuestionType.Input,
    rightAnswer: "",
  };
}

export function createEmptySelectQuestion(): SelectQuestion {
  return {
    title: "",
    type: QuestionType.Checkbox,
    answers: [createEmptyAnswer()],
    rightAnswers: new Set([0]),
  };
}
