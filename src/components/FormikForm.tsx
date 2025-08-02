// src/components/FormikForm.tsx
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import Input from './Input';

const validationSchema = Yup.object({
  name: Yup.string().required('Імʼя обовʼязкове'),
  email: Yup.string().email('Неправильний формат email').required('Email обовʼязковий'),
  password: Yup.string().min(6, 'Мінімум 6 символів').required('Пароль обовʼязковий'),
});

const FormikForm = () => {
  return (
    <div>
      <h2>Форма з Formik</h2>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          alert(JSON.stringify(values, null, 2));
        }}
      >
        <Form>
            <Field name="name">
              {({ field, meta }: any) => (
                <Input
                  label="Імʼя"
                  {...field}
                  error={meta.error}
                  touched={meta.touched}
                />
              )}
            </Field>

            <Field name="email">
              {({ field, meta }: any) => (
                <Input
                  label="Email"
                  type="email"
                  {...field}
                  error={meta.error}
                  touched={meta.touched}
                />
              )}
            </Field>

            <Field name="password">
              {({ field, meta }: any) => (
                <Input
                  label="Пароль"
                  type="password"
                  {...field}
                  error={meta.error}
                  touched={meta.touched}
                />
              )}
            </Field>

            <button type="submit">Надіслати</button>
        </Form>

      </Formik>
    </div>
  );
};

export default FormikForm;
