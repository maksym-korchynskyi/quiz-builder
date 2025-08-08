"use client";

import { memo } from "react";
import { useFormContext } from "react-hook-form";

import { BooleanFormData } from "@/types/quiz";
import { answerValidator } from "@/validators/formValidators";

interface BooleanQuestionProps {
  index: number;
  answerIndex: number;
  isAnswerRight: boolean;

  onRemove: () => void;
  onChange: () => void;
}

export const BooleanQuestion = memo(function BooleanQuestion({
  index,
  answerIndex,
  isAnswerRight,
  onRemove,
  onChange,
}: BooleanQuestionProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<BooleanFormData>();

  return (
    <label className="flex items-start space-x-3">
      <input
        type="radio"
        value={answerIndex}
        checked={isAnswerRight}
        onChange={onChange}
        className="mt-2 w-5 h-5 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500 cursor-pointer"
      />

      <div className="flex flex-col flex-1">
        <div className="flex">
          <input
            {...register(
              `questions.${index}.answers.${answerIndex}.answer`,
              answerValidator
            )}
            className={`border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500`}
            placeholder={`Answer ${answerIndex + 1}`}
          />

          <button
            type="button"
            onClick={onRemove}
            className="ml-3 mr-1 text-gray-400 cursor-pointer hover:text-red-600 text-xl font-bold"
          >
            ×
          </button>
        </div>

        {errors.questions?.[index] && (
          <p className="text-red-500 text-sm mt-1">
            {errors.questions[index].message}
          </p>
        )}

        {errors.questions?.[index]?.answers?.[answerIndex]?.answer && (
          <p className="text-red-500 text-sm mt-1">
            {errors.questions[index].answers[answerIndex].answer.message}
          </p>
        )}
      </div>
    </label>
  );
});
