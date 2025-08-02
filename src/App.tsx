// src/App.tsx
import FormikForm from './components/FormikForm';
import ReactHookForm from './components/ReactHookForm';

const App = () => {
  return (
    <div style={{ padding: '2rem' }}>
      <h1>Домашнє завдання: Валідація форм</h1>
      <FormikForm />
      <hr />
      <ReactHookForm />
    </div>
  );
};

export default App;
