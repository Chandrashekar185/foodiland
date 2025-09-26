import {useState} from "react"
import "./loginform.css"; 
const Loginform=({onlogin})=>{
    const [user,setUser]=useState("");
    

    const handlefocusEvent=(e)=>{
        setUser(e.target.value)
        
    }
    const handleClickEvent=(e)=>{
        e.preventdefault();
       onlogin(user);
        setUser("");
    }

    return (
        <div className="form-wrapper">
            <form
             onSubmit={handleClickEvent}
         className="form-card">
                 <div className="background">
        <div className="shape"></div>
        <div className="shape"></div>
    </div>
                <label htmlFor="message">Username</label>
                <input type="text" name="message" 
                    value={user} 
                    id="message"
                    onChange={handlefocusEvent}
                    placeholder="Enter your username"
                />
                
                <label htmlFor="pwd">Password</label>
                <input type="password"
                    id="pwd"
                    placeholder="Enter your password"
                />
                <div className="button-group">
                    <button type="submit">Login</button>
    
                    
                </div>
            </form>
             
        </div> 

    )
}
export default Loginform