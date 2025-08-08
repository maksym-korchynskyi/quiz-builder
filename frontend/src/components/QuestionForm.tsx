"use client";

import { ChangeEvent, memo } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import { FormData, QuestionType } from "@/types/quiz";
import { questionValidator } from "@/validators/formValidators";

import { BooleanQuestionForm } from "./question-forms/BooleanQuestionForm";
import { SelectQuestionForm } from "./question-forms/SelectQuestionForm";

import {
  createEmptyBooleanQuestion,
  createEmptyInputQuestion,
  createEmptySelectQuestion,
} from "@/utils/createEmptyQuestion";

import { InputQuestion } from "./questions/InputQuestion";

interface QuestionFormProps {
  index: number;
  onRemove: (answerIndex: number) => void;
}

export const QuestionForm = memo(function QuestionForm({
  index,
  onRemove,
}: QuestionFormProps) {
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext<FormData>();

  const type = useWatch({
    name: `questions.${index}`,
  }).type;

  const handleTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newType = e.target.value as QuestionType;

    switch (newType) {
      case QuestionType.Boolean:
        setValue(`questions.${index}`, createEmptyBooleanQuestion());
        break;

      case QuestionType.Input:
        setValue(`questions.${index}`, createEmptyInputQuestion());
        break;

      case QuestionType.Checkbox:
        setValue(`questions.${index}`, createEmptySelectQuestion());
        break;
    }
  };

  return (
    <div className="relative space-y-4 border p-4 rounded shadow-sm">
      <button
        type="button"
        onClick={() => onRemove(index)}
        className="absolute top-2 right-5 text-gray-400 cursor-pointer hover:text-red-600 text-xl font-bold"
      >
        ×
      </button>

      <label className="block font-medium">
        Question #{index + 1}
        <input
          {...register(`questions.${index}.title`, questionValidator)}
          className="border p-2 w-full mt-1 rounded"
          placeholder="Enter question text"
        />
        {errors.questions?.[index]?.title && (
          <p className="text-red-500 text-sm mt-1">
            {errors.questions[index].title.message}
          </p>
        )}
      </label>

      <label className="block font-medium mt-3">
        Type
        <select
          {...register(`questions.${index}.type`)}
          onChange={handleTypeChange}
          className="border p-2 w-full mt-1 rounded text-black bg-white dark:bg-black dark:text-white"
        >
          {Object.values(QuestionType).map((t) => (
            <option
              key={t}
              value={t}
              className="bg-white text-black dark:bg-black dark:text-white"
            >
              {t}
            </option>
          ))}
        </select>
      </label>

      {type === QuestionType.Boolean && <BooleanQuestionForm index={index} />}
      {type === QuestionType.Input && <InputQuestion index={index} />}
      {type === QuestionType.Checkbox && <SelectQuestionForm index={index} />}
    </div>
  );
});
