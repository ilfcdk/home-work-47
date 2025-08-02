# 📄 Валідація форм у React з TypeScript

Цей проєкт демонструє використання **Formik** з **Yup** та **React Hook Form** з валідацією введених даних у формах на TypeScript.

## 🧱 Технології

- React + TypeScript
- Formik
- Yup
- React Hook Form
- @hookform/resolvers

## 📂 Структура
```
src/
├── components/
│ ├── FormikForm.tsx // форма з Formik + Yup
│ ├── ReactHookForm.tsx // форма з React Hook Form + Yup
│ └── Input.tsx // універсальний компонент поля вводу
├── App.tsx
├── main.tsx
└── index.css
```
## ✅ Валідація

Formik + Yup
Форма включає поля:

Імʼя – обовʼязкове
Email – має бути у форматі електронної пошти
Пароль – мінімум 6 символів

React Hook Form + Yup
Форма включає поля:

Номер телефону – приймаються такі формати:
+38 (099) 519-52-55
+380995195255
0995195255

Дата народження – не може бути в майбутньому

# 🌐 Демо

Посилання на розгорнутий проєкт: [Vercel](https://home-work-47.vercel.app/)