"use client";

import { useFormContext } from "react-hook-form";

import { BooleanQuestion } from "../questions/BooleanQuestion";
import { InputFormData } from "@/types/quiz";
import { createEmptyAnswer } from "@/utils/createEmptyAnswer";
import { useCallback } from "react";

export function InputQuestionForm({ index }: { index: number }) {
  const { watch, setValue } = useFormContext<InputFormData>();

  const handleChange = useCallback(
    (answerIndex: number) => {
      setValue(`questions.${index}.rightAnswer`, answerIndex);
    },
    [index, setValue]
  );

  const rightAnswer = watch(`questions.${index}.rightAnswer`);

  return (
    <div className="space-y-4">
      <div className="font-medium">Questions</div>
      <InputQuestion
        key={answer.id}
        index={index}
        answerIndex={answerIndex}
        isAnswerRight={answerIndex === rightAnswer}
      />
      <div className="flex justify-center">
        <button
          type="button"
          onClick={addNewAnswer}
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 cursor-pointer transition"
        >
          Add new answer
        </button>
      </div>
    </div>
  );
}
