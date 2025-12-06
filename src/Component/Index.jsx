
import React, { useState } from 'react'
import data from './data';

function Index() {
    const [Selected , setSelected] = useState(null);    
function handlesingle(getCurrentId) {
    console.log("clicked", getCurrentId);
    setSelected(getCurrentId);

    if(Selected === getCurrentId) {
        setSelected(null);  
    }


    }
    
  return (
    <>
       {
        data && data.length> 0 ? data.map((item) =>
        (
        <div onClick={ () => handlesingle(item.id)}>
            <h3>{item.question}</h3>
            <span >+</span>
           
            {
                Selected === item.id ? <p>{item.answer}</p> : null  
            }
     </div>

        )) : <h3>No Data Found</h3>

       }
        
        </>
  )
}

export default Index