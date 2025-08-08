"use client";

import { useFieldArray, useFormContext } from "react-hook-form";

import { SelectFormData } from "@/types/quiz";
import { SelectQuestion } from "../questions/SelectQuestion";
import { createEmptyAnswer } from "@/utils/createEmptyAnswer";
import { useCallback } from "react";

export function SelectQuestionForm({ index }: { index: number }) {
  const {
    watch,
    control,
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext<SelectFormData>();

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

  const rightAnswers = watch(`questions.${index}.rightAnswers`);

  const handleRemove = useCallback(
    (answerIndex: number) => {
      const lastIndex = answers.length - 2;
      const rightAnswers = getValues(`questions.${index}.rightAnswers`);

      const bigestIndex = Math.max(...rightAnswers);

      if (lastIndex < bigestIndex) {
        rightAnswers.delete(bigestIndex);
        setValue(`questions.${index}.rightAnswers`, new Set(rightAnswers));
      }

      remove(answerIndex);
    },
    [answers.length, getValues, index, remove, setValue]
  );

  const handleChange = useCallback(
    (answerIndex: number) => {
      const rightAnswers = getValues(`questions.${index}.rightAnswers`);

      if (rightAnswers.has(answerIndex)) {
        rightAnswers.delete(answerIndex);
      } else {
        rightAnswers.add(answerIndex);
      }

      setValue(`questions.${index}.rightAnswers`, new Set(rightAnswers));
    },
    [getValues, index, setValue]
  );

  return (
    <div className="space-y-4">
      Questions
      {answers.map((answer, answerIndex) => (
        <SelectQuestion
          key={answer.id}
          index={index}
          answerIndex={answerIndex}
          isAnswerRight={rightAnswers.has(answerIndex)}
          onRemove={handleRemove}
          onChange={handleChange}
        />
      ))}
      {errors.questions?.[index]?.rightAnswers && (
        <p className="text-red-500 text-sm mt-1">
          {errors.questions?.[index]?.rightAnswers.message}
        </p>
      )}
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
