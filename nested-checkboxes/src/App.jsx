import './App.css'
import {useState} from "react";

const checkboxData = [
    {
        id: 1,
        name: "Fruits",
        children: [
            {
                id: 2,
                name: "Apple"
            },
            {
                id: 3,
                name: "Banana"
            },
            {
                id: 4,
                name: "Citrus",
                children: [
                    {
                        id: 5,
                        name: "Orange"
                    },
                    {
                        id: 6,
                        name: "Lemon"
                    },
                ],
            },
        ],
    },
    {
        id: 7,
        name: "Vegetables",
        children: [
            {
                id: 8,
                name: "Tomato"
            },
            {
                id: 9,
                name: "Cucumber"
            },
        ],
    },
];

const CheckBoxes = ({data, checked, setChecked}) => {
    const handleChange = (isChecked, node) => {
        setChecked(prev => {
            const newState = {...prev, [node.id]: isChecked};
            //if children are present, check them all and add them to new state
            const updateChildren = (node) => {
                //node.children.forEach()
                node.children?.forEach((nodeChild) => {
                    newState[nodeChild.id] = isChecked;
                    nodeChild.children && updateChildren(nodeChild);
                })
            }
            updateChildren(node);

            const verifyChecked = (node) => {
                if (!node.children?.length) {
                    return newState[node.id] || false;
                }
                const allStatesChecked = node.children
                    .map(child => verifyChecked(child))
                    .every(Boolean);

                newState[node.id] = allStatesChecked;
                return allStatesChecked;
            }
            checkboxData.forEach(node => verifyChecked(node));
            return newState;
        })
    }
    return <div>
        {data.map(node => <div key={node.id} className={"parent"}>
            <input type={"checkbox"} checked={checked[node.id] || false}
                   onChange={e => handleChange(e.target.checked, node)}/>
            <span>{node.name}</span>
            {node.children && <CheckBoxes data={node.children} checked={checked} setChecked={setChecked}/>}
        </div>)}
    </div>
}

function App() {
    const [checked, setChecked] = useState({});
    return (
        <div>
            <h1>Nested Checkboxes</h1>
            <div>
                <CheckBoxes data={checkboxData} checked={checked} setChecked={setChecked}/>
            </div>
        </div>
    )
}

export default App
