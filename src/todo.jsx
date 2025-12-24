export default function ToDo ({task,done,time =0}) {
    
        
        if (done ===true) {
            return(
            null
            )
        }
            else{
        return (
         <p>to be done:{task}</p>
            )
        }
        
        
    

 }

// 2 export default function ToDo ({task,done,time =0}) {
    
        
//        return (done ===true?  
//              <p>done:{task} duration:{time}</p>
//             : 
//        <p>pending:{task} duration:{time}</p>
//               ) 


//             }
// export default function ToDo ({task,done,time =0}) {
    
        
//        return done ===true && 
//              <p>done:{task} duration:{time}</p>
            


//             }

// 4 export default function ToDo({task,done,time=0}){
//     let listItem ;
//     const displayTime = time?time:100
//     if(done){
//         listItem =   <p>done:{task} duration:{time}</p>
//     }
//     else {
//         listItem =  <p>to be done:{task}</p>
//     }
//     return listItem
// }