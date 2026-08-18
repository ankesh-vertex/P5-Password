import PasswordInput from "./components/PasswordInput.jsx";

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#292929]">
      <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-[#cfc3aa]/10 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#cfc3aa]/10 blur-3xl" />

      <PasswordInput />
    </main>
  );
}

export default App;