import { useState } from "react";

function MessageBoard({ initialMessages = [] }) {
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState(initialMessages);

  const addMessage = () => {
    setMessages([...messages, inputText]);
  };

  const deleteMessage = (indexToDelete) => {
    setMessages(messages.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={addMessage}>
          Submit
        </button>
      </div>
      <div class="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button
              className="delete-button"
              onClick={() => deleteMessage(index)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
