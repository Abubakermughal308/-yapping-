import { Component } from "react";

class UserPage extends  Component {
    constructor(){
        super();
        console.log("CONSTRUCTOR CALLED");
        this.state={
            userInfo : {
                name:"default name",
                age : "NAN",
                location:"123road , default"
            }
        }
    }
    async componentDidMount(){
        const data = await  fetch("https://api.github.com/users/abubakermughal308")
        const json = await data.json()
        console.log(json);
        this.setState({
            userInfo : json
        })
        
        
    }
    componentWillUnmount(){
        console.log("component will mount");
        
    }
    render(){
        console.log("render called");
        console.log("json" , this.state.userInfo);

        
        return(
            <div>
                
            </div>
        )
    }
}
export default UserPage;