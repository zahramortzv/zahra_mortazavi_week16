import { useState } from 'react'

function InputComponent({cities}) {

    const [suggestedName, setSuggestedName] = useState("");
    const [cityName, setCityName] = useState("")

    const changeHandler = (e) =>{
        const value = e.target.value;
        setCityName(value)

        const result = cities.find(element => {
        return element.startsWith(value)
        });

        if(value){
            setSuggestedName(result);
        }else{
            setSuggestedName("")
        }

    }

    return (
    <div className="search-container">
        <div className="search-box">
            <span className="location-icon">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                </svg>
            </span>
            <input
                type="text"
                value={cityName}
                onChange={changeHandler}
                placeholder="Search for a city..."
            />

            <span className="search-icon">⌕</span>
        </div>

        {suggestedName && cityName && (
            <div className="suggestion">
                {suggestedName}
            </div>
        )}
    </div>
)
    
}

export default InputComponent