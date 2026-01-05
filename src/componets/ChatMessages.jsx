import { useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import "./ChatMessages.css";

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current; // containerElem contains the current div element
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight; //this helps us to controll how to scroll
    }
  }, [chatMessages]); //hooks should not be inside anything life if statement or for loop
  //useEffect = run some code after the component is created or updated
  //[chatMtessages] this is called depedency array , for useEffect to not run evry often we use dependecy to control when the useEffect hould run

  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
}

export default ChatMessages;
