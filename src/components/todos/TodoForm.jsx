import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { addTodo } from '../../features/todos/todosSlice';
import { todoSchema } from '../../utils/todoSchema';
import styles from './TodoForm.module.scss';

function TodoForm () {
  const dispatch = useDispatch();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(addTodo(values.body.trim()));
    resetForm();
  };

  return (
    <Formik
      initialValues={{ body: '' }}
      validationSchema={todoSchema}
      onSubmit={handleSubmit}
    >
      {() => (
        <Form className={styles.form}>
          <span className={styles.span}></span>
          <Field
            name='body'
            placeholder='Create a new todo...'
            className={styles.input}
            maxLength={40}
          />

          <ErrorMessage name='body' component='div' className={styles.error} />
        </Form>
      )}
    </Formik>
  );
}

export default TodoForm;
