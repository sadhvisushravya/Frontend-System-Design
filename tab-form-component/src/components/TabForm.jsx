import Profile from "./Profile.jsx";
import Interests from "./Interests.jsx";
import Settings from "./Settings.jsx";
import '../App.css';
import {useState} from "react";

const TabForm = () => {
    const [data, setData] = useState({
        name: "Sadhvi",
        age: 25,
        email: "siri@gmail.com",
        interests: ["coding", "movies"],
        theme: "dark"
    });
    const [errors, setErrors] = useState({});
    const [activeTab, setActiveTab] = useState(0);
    const tabs = [
        {
            name: "Profile",
            component: Profile,
            validate: () => {
                const err = {}
                if (!data.name || data.name.length < 2) {
                    err.name = "Name is not valid"
                }
                if (!data.age || data.age < 18) {
                    err.age = "Age is not valid"
                }
                if (!data.email || data.email.length < 2) {
                    err.email = "Email is not valid"
                }
                setErrors(err);
                return !(err.name || err.age || err.email);
            }
        },
        {
            name: "Interests",
            component: Interests,
            validate: () => {
                const err = {};
                if (data.interests.length < 1) {
                    err.interests = "Select at least 1 interest";
                }
                setErrors(err);
                return !err.interests;
            }
        },
        {
            name: "Settings",
            component: Settings,
            validate: () => {
                return true;
            }
        }

    ]
    const ActiveComponent = tabs[activeTab].component;
    const handleNextClick = () => {
        if (tabs[activeTab].validate()) {
            setActiveTab(prev => prev+1);
        }
    }
    const handlePrevClick = () => {
        if (tabs[activeTab].validate()) {
            setActiveTab(prev => prev-1);
        }
    }
    const handleSubmitClick = () => {
        //make api call
        console.log('data>>>', data);
    }
    return (
        <div>
            <div className="heading-container">
                {tabs.map((t, index) => (
                    <div className="heading" key={index} onClick={() => setActiveTab(index)}>{t.name}</div>
                ))}
            </div>
            <div className="tab-body">
                <ActiveComponent data={data} setData={setData} errors={errors}/>
            </div>
            <div>
                {activeTab > 0 && <button onClick={handlePrevClick}>Prev</button>}
                {activeTab < tabs.length-1 && <button onClick={handleNextClick}>Next</button>}
                {activeTab === tabs.length-1 && <button onClick={handleSubmitClick}>Submit</button>}
            </div>
        </div>
    )
}

export default TabForm