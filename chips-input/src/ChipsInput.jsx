import React, { useState } from "react";
import './styles.css'
function ChipsInput() {

    const [inputText, setInputText] = useState("")
    const [chips, setChips] = useState([]);

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && inputText.trim() !== "") {
            //logic to add chips
            setChips((prev) => [...prev, e.target.value])
            setInputText("");
        }
    }

    const handleRemove = (index) => {
        let newArr = [...chips];
        newArr.splice(index, 1);
        setChips(newArr);
    }
    return (
        <div className='main-container'>
            <h2>Chips Input</h2>
            <input
                type="text"
                placeholder="Type a chip and press tag"
                className="input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => handleKeyDown(e)}
            />
            <div style={{display : "flex"}}>
                {chips.map((chip, index) => (
                    <div style={{backgroundColor : "gray", margin : "10px", padding : "5px", color : "white", borderRadius : "100px"}}>
                        {chip}
                        <button onClick={() => handleRemove(index)} style={{color: "red"}}>X</button>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default ChipsInput;