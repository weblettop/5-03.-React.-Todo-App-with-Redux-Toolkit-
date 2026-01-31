import * as yup from 'yup';

export const todoSchema = yup.object({
  body: yup
    .string()
    .trim()
    .transform(value => value.trim())
    .min(1, 'Task cannot be empty')
    .max(40, 'Maximum 40 symbols')
    .required('Task cannot be empty'),
});
