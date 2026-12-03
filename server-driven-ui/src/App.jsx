import { useState } from "react";
import DynamicRenderer from './DynamicRenderer'

function App() {
  const [config] = useState({
      components: [{type: "text", title: "Hello"}, {
        id: "c1",
        type: "carousel",
        children: [
          { id: "p1", type: "productCard", title: "Milk", price: 1 },
          { id: "p2", type: "productCard", title: "Bread", price: 2 }
        ]
      }]
  })

  return (
    <>
    <DynamicRenderer component={config.components}/>
    </>
    
  )
}

export default App;