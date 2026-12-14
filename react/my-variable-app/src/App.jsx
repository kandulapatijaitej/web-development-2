// import React, { useState } from "react";    (create a function anmd then call the function back)

// function App(){
//   const[show,setShow]=useState(true)
//   function changer(){
//     setShow(!show)  }

//   return(
//     <div>
// <input placeholder="enter the pasword" type={show ? "password":"text"}/>
// <button onClick={changer}>see/hide</button>

// </div>


//   )

// }
// export default App 
// 

// (example given by arrow function)
// import React, { useState } from "react";

//  function App(){
// const[atype,setType] = useState(false)


  

//   return(
//     <div>
// <input placeholder="enter the password" type={ atype ? "text":"password"} />
// <button onClick={()=> setType(!atype) }>see/hide</button>
// </div>
// )
// }
//  export default App




//  import React from "react";   (example of cart number)
//  import { useState } from "react";

//  function App(){

//    const [like,setLike] = useState(17)


//    function IncreaseLike(){
//        setLike(like + 1)

//        console.log(like)    
//  }
 

//    return(
//          <div>
//           <h2>Like/Cart :  {like}  </h2>
//           <button onClick={IncreaseLike}>Increase</button>
//        </div>
//    )
//  }

//  export default App
//  EMAMPLE FOLLOWING BUTTON
// import React, { useState } from "react";


// function App(){

// const [status,setStatus]=useState(false)





//   return(
// <div>
// <button onClick={()=> setStatus(!status)}>{status ? "following":"follow"}</button>
// </div>


//   )
// }
// export default App
// exmaplem login logout
import React from "react";
import { useState } from "react";
import Button from "./addbutton";

function App(){



const [currentstatus,setCurrentstatus]=useState(false)


  return(
<div>

  <button onClick={()=> setCurrentstatus(!currentstatus)}>{currentstatus ? "logout":"login"}  </button>
  <Button/>
</div>

  )
}
export default App