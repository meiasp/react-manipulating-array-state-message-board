import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([
    "Hello all ! This is first message.",
  ]);

  const [messageText, setMessageText] = useState("");

  const handleSubmit = () => {
    if (messageText.trim() === "") {
      return;
    }

    setMessages([...messages, messageText]);
    setMessageText("");
  };

  const handleDelete = (indexToDelete) => {
    setMessages(messages.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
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
            <button
              className="delete-button"
              onClick={() => handleDelete(index)}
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
