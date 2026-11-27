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
            <span className="location-icon">⌖</span>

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