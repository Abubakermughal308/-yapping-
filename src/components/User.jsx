import { Component } from "react";

class User extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 1,
    };
  }
  render() {
    const { name, age, contact } = this.props;
    const { count } = this.state;
    return (
      // <div>
      //     <h1>name : {name}</h1>
      //     <h1>Age :{age}</h1>
      //     <h1>contact :{contact}</h1>
      // </div>

      <div className="flex mx-auto justify-center my-3 items-center w-4/12">
        <div className="text-xl font-bold">
          <h1>Count : {count}</h1>
          <button
            className="border bg-gray-300"
            onClick={() => this.setState = ({ count : count + 1 }) }
          >
            Increase count
          </button>
          <h3> Name : {name}</h3>
          <h3> Age : {age}</h3>
          <h1>contact :{contact}</h1>
        </div>
      </div>
    );
  }
}
export default User;
