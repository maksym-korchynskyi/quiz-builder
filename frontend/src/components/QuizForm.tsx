"use client";

import React, { useCallback } from "react";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";

import { QuestionForm } from "./QuestionForm";

import { QuestionType, QuizQuestion } from "@/types/quiz";
import { titleValidator } from "@/validators/formValidators";
import { createEmptyBooleanQuestion } from "@/utils/createEmptyQuestion";

export interface FormData {
  title: string;
  questions: QuizQuestion[];
}

export default function CreateForm() {
  const methods = useForm<FormData>({
    defaultValues: {
      title: "",
      questions: [createEmptyBooleanQuestion()],
    },
  });

  const {
    fields: questions,
    append,
    remove,
  } = useFieldArray({
    control: methods.control,
    name: "questions",
  });

  const addNewQuestion = () => {
    append(createEmptyBooleanQuestion());
  };

  const onSubmit = () => {
    const questions = methods.getValues("questions");

    if (!questions.length) {
      methods.setError("questions", {
        message: "Please, create at least one question",
      });
    } else {
      methods.clearErrors("questions");
    }

    questions.forEach((question, index) => {
      if (question.type === QuestionType.Checkbox) {
        if (!question.answers.length) {
          methods.setError(`questions.${index}.answers`, {
            message: "Please, create at least one answer",
          });
        } else {
          methods.clearErrors(`questions.${index}.answers`);
        }

        if (!question.rightAnswers.size) {
          methods.setError(`questions.${index}.rightAnswers`, {
            message: "Please, choose at least one answer",
          });
        } else {
          methods.clearErrors(`questions.${index}.rightAnswers`);
        }
      } else if (question.type === QuestionType.Boolean) {
        if (!question.answers.length) {
          methods.setError(`questions.${index}.answers`, {
            message: "Please, create at least one answer",
          });
        } else {
          methods.clearErrors(`questions.${index}.answers`);
        }
      }
    });
  };

  const handleRemove = useCallback(
    (index: number) => {
      remove(index);
    },
    [remove]
  );

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, onSubmit)}
        className="space-y-4 max-w-2xl mx-auto p-4"
      >
        <div>
          <label className="block font-medium mb-1">Title:</label>
          <input
            {...methods.register("title", titleValidator)}
            className="border p-2 w-full rounded"
            placeholder="Enter quiz title"
          />
          {methods.formState.errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {methods.formState.errors.title.message}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {questions.map((field, index) => (
            <QuestionForm
              key={field.id}
              index={index}
              onRemove={handleRemove}
            />
          ))}
        </div>

        {methods.formState.errors.questions?.message && (
          <p className="text-red-500 text-sm">
            {methods.formState.errors.questions?.message}
          </p>
        )}

        <div className="flex justify-center">
          <button
            type="button"
            onClick={addNewQuestion}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 cursor-pointer transition"
          >
            Add new question
          </button>
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition block mx-auto"
        >
          Надіслати
        </button>
      </form>
    </FormProvider>
  );
}
