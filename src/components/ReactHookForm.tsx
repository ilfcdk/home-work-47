// src/components/ReactHookForm.tsx
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import Input from './Input';

type FormData = {
  phone: string;
  birthDate: string;
};

const schema = Yup.object({
  phone: Yup.string()
    .matches(/^(\+?38)?\s?\(?0\d{2}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/, 'Невірний номер телефону')
    .required('Телефон обовʼязковий'),
  birthDate: Yup.string()
    .required('Дата народження обовʼязкова')
    .test('is-valid-date', 'Невірна дата', (value) => {
      return !isNaN(Date.parse(value || ''));
    }),
    //.max(new Date(), 'Дата не може бути в майбутньому')
    //.required('Дата народження обовʼязкова'),
});

const ReactHookForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    alert(JSON.stringify(data, null, 2));
  };

  return (
    <div>
      <h2>Форма з React Hook Form</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Телефон"
          name="phone"
          register={register}
          error={errors.phone?.message}
          touched={!!errors.phone}
        />

        <Input
          label="Дата народження"
          name="birthDate"
          type="date"
          register={register}
          error={errors.birthDate?.message}
          touched={!!errors.birthDate}
        />

        <button type="submit">Надіслати</button>
      </form>
    </div>
  );
};

export default ReactHookForm;
