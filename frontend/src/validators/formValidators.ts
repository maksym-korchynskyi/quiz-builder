const lengthValidator = {
  minLength: { value: 6, message: "Min length is 6 characters" },
  maxLength: { value: 50, message: "Max length is 50 characters" },
};

export const titleValidator = {
  ...lengthValidator,
  required: "Title is required",
};

export const questionValidator = {
  ...lengthValidator,
  required: "Question is required",
};

export const answerValidator = {
  ...lengthValidator,
  required: "Answer is required",
};
