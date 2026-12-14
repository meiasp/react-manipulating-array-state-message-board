import "./App.css";
import MessageBoard from "./components/MessageBoard";

const initialMessages = [
  "Hello all ! This is first message.",
  "Hello all ! This is second message.",
  "Hello all ! This is third message.",
];

function App() {
  return (
    <div className="App">
      <MessageBoard initialMessages={initialMessages} />
    </div>
  );
}

export default App;
