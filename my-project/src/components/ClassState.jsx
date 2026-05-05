import React, { Component } from "react";

class ClassState extends Component {
  state = {
    count: 0,
  };

  render() {
    return (
      <div>
        <h3>Count: {this.state.count}</h3>

        <button
          onClick={() =>
            this.setState({
              count: this.state.count + 1,
            })
          }
        >
          Increase
        </button>
      </div>
    );
  }
}

export default ClassState;