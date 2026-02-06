import { useState } from "react";
import "./App.css";

function App() {
  // single input message
  const [message, setMessage] = useState("");

  // list of messages
  const [messages, setMessages] = useState([
    {  id:"1",
      text: "",
      isEditable:false

     }
  ]);

  // add message
  const add = (e) => {
    e.preventDefault();

    if (message.trim() === "") return;

    setMessages((prev) => [{
      id:Date.now,
      text:message,
      isEditable:false
    },...prev
      
    ]);

    setMessage("");
  };

  // Whoever Like to Update Edit whatever You call that Now its Here Finally 

  const UpdateText=(id,text)=>{
    setMessages((prev)=>
       prev.map((item)=>
        item.id===id?{...item,text:text}:
         item
      )
    );
    
  }
 //
  //  Changing the Toggln ething 
  const ToggleThing=(id)=>{
    setMessages((prev)=>
      prev.map((item)=>
      item.id===id?{...item,isEditable:!item.isEditable}:
    item)
    )
  }

  return (
    <>
      <form onSubmit={add}>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
       {messages.map((prev)=>
           <li key={prev.id}>
            <input
              value={prev.text}
              // Here It might be Bit Little Awkerd Whgen you First See it 
              // Readlyonly works When its Value is Actually True Here 
              // Default AVlue of isEditable is Flase right then !False is True 
              // when button clicks evrthing changes you know that  
              readOnly={!prev.isEditable}
               onChange={(e)=>UpdateText(prev.id,e.target.value)

               }/>
               <button onClick={()=>ToggleThing(prev.id)}>
                {prev.isEditable ? "📁 Save" : "✏️ Edit"}
               </button>
           </li>
           )}
      </ul>
    </>
  );
}

export default App;
