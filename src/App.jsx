import { useState } from "react";
import { ChatInput } from "./componets/ChatInput";
import ChatMessages from "./componets/ChatMessages";
import "./App.css";

function App() {
  //react.useState return an array , also a state when is updated it also update the html , so we
  //convert the array(data)  into a state
  //useState give us two value the current data and updater function
  const [chatMessages, setChatMessages] = useState([
    {
      message: "hello chatbot",
      sender: "user",
      id: "id1",
    },
    {
      message: "Hello! How can I help you?",
      sender: "robot",
      id: "id2",
    },
    {
      message: "can you get me todays date?",
      sender: "user",
      id: "id3",
    },
    {
      message: "Today is December 23",
      sender: "robot",
      id: "id4",
    },
  ]);
  // const {chatMessages , setChatMessages} = array;
  //  const chatMessages = array[0]; //current value / data
  //const setChatMessages = array[1]; //updater function = use this to update the data since doing this will also updste the html

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
