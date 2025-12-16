// import { useState } from "react";
import React from "react";

class ClassCounter extends  React.Component
{
    constructor(props)
    {
        super(props);
        this.state = {
            count : 1,
        }
    }

    render()
    {
        return (
            <div>
                <h1>
                    Class Counter: {this.state.count}
                </h1>
                <button onClick={()=>this.setState({count:this.state.count + 1})}>Increase: </button>
                <button onClick={()=>this.setState({count:this.state.count - 1})}>Decrease: </button>
            </div>
        )
    }
}

export default ClassCounter
