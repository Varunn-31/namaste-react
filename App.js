/**   <div>
 * <div>
 *    Hello world from React!   
 * 
 * 
*/

///

const parent = React.createElement(
    "div", 
    {id : "parent"}, 
    React.createElement("div", {id : "child"},
       [ React.createElement("h1", {xyz :"124"} , "I am h1 tag") , 
        React.createElement("h2", {xyz :"114"} , "I am h2 tag")]
    
    
    
    ));



console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);