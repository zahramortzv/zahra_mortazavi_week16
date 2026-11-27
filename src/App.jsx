import InputComponent from "./InputComponent";
import citiesName from "./cities.json";

function App() {
 

  return (
    <div >
      <InputComponent cities={citiesName}/>
    </div>
  );
}

export default App;
