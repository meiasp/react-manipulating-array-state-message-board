import { useState } from "react";

function MessageBoard() {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState([]);
  function handleSubmit() {
      setMessages([...messages, inputText]);
      setInputText("");
  }
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            value = {inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter message here"
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => setMessages(messages.filter((_, i) => i !== index))}>
              x``
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
