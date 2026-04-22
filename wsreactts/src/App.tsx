import React from 'react';
import Profil from './Components/Profil';



function App() {
  var name = "Marie"
  name = "Youssef"

  var age : number = 27

  var show : boolean = false
  return (
    <div>
      <h1>Workshop React TS</h1>
      <Profil name={name} age={age} show={show}/>
    </div>
  );
}

export default App;
