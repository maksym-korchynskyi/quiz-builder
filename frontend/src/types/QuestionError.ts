import { FieldError } from "react-hook-form";

import {
  BooleanQuestion,
  SelectQuestion,
  InputQuestion,
  QuestionType,
} from "./quiz";

type BooleanQuestionError = Partial<
  Record<keyof BooleanQuestion, FieldError>
> & { type: QuestionType.Boolean };

type InputQuestionError = Partial<Record<keyof InputQuestion, FieldError>> & {
  type: QuestionType.Input;
};

type CheckboxQuestionError = Partial<
  Record<keyof SelectQuestion, FieldError>
> & { type: QuestionType.Boolean };

export type QuestionError =
  | BooleanQuestionError
  | InputQuestionError
  | CheckboxQuestionError;
