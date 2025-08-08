"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import { BooleanQuestion } from "../questions/BooleanQuestion";
import { BooleanFormData } from "@/types/quiz";
import { createEmptyAnswer } from "@/utils/createEmptyAnswer";
import { useCallback } from "react";

export function BooleanQuestionForm({ index }: { index: number }) {
  const {
    watch,
    control,
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext<BooleanFormData>();

  const {
    fields: answers,
    append,
    remove,
  } = useFieldArray({
    control,
    name: `questions.${index}.answers`,
  });

  const addNewAnswer = () => {
    append(createEmptyAnswer());
  };

  const handleRemove = useCallback(
    (answerIndex: number) => {
      const lastIndex = answers.length - 2;

      if (lastIndex < getValues(`questions.${index}.rightAnswer`)) {
        setValue(`questions.${index}.rightAnswer`, lastIndex);
      }

      remove(answerIndex);
    },
    [answers.length, getValues, index, remove, setValue]
  );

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
      {answers.map((answer, answerIndex) => (
        <BooleanQuestion
          key={answer.id}
          index={index}
          answerIndex={answerIndex}
          isAnswerRight={answerIndex === rightAnswer}
          onRemove={() => handleRemove(answerIndex)}
          onChange={() => handleChange(answerIndex)}
        />
      ))}
      {errors.questions?.[index]?.answers && (
        <p className="text-red-500 text-sm mt-1">
          {errors.questions?.[index]?.answers.message}
        </p>
      )}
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
