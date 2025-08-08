"use client";

import { memo } from "react";
import { useFormContext } from "react-hook-form";

import { InputFormData } from "@/types/quiz";
import { answerValidator } from "@/validators/formValidators";

interface InputQuestionProps {
  index: number;
}

export const InputQuestion = memo(function InputQuestion({
  index,
}: InputQuestionProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<InputFormData>();

  return (
    <label className="flex flex-col flex-1 font-medium">
      Right your answer
      <input
        {...register(`questions.${index}.rightAnswer`, answerValidator)}
        className={`border rounded p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500`}
        placeholder={`Writh your answer`}
      />
      {errors.questions?.[index]?.rightAnswer && (
        <p className="text-red-500 text-sm mt-1">
          {errors.questions[index].rightAnswer.message}
        </p>
      )}
    </label>
  );
});
