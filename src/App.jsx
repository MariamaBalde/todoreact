import Header from './composant/Header';
import InputTache from './composant/InputTache';
import TableTache from './composant/TableTache';
import { TodoProvider } from './composant/context/TodoProvider';
import Login from './composant/Login';

export default function App() {
  const isConnected = Boolean(localStorage.getItem('token'));
  return (
    isConnected ? (
      <TodoProvider>
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
          <Header />
          <div className="w-full max-w-2xl mt-8">
            <InputTache />
            <div className="mt-8">
              <TableTache />
            </div>
          </div>
        </div>
      </TodoProvider>
    ) : (
      <Login />
    )
  );
}
