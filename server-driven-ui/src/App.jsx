import { useState } from 'react';
import DynamicRenderer from './DynamicRenderer'
import './style.css'

function App() {
  const [config] = useState({
    components: [{type: "text", title: "Hello!"}]
  })
  return (
    <DynamicRenderer component={config.components}/>
  )
}

export default App
