import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 5
        };
    }

    incrementCount = () => {
        this.setState((previousState) => ({
            count: previousState.count + 1
        }));
    };

    render() {
        return (
            <section className="card counter" aria-labelledby="counter-heading">
                <h2 id="counter-heading">Counter</h2>
                <p className="counter-value">
                    Count: <span aria-live="polite" aria-atomic="true">{this.state.count}</span>
                </p>
                <button className="btn btn-success" type="button" onClick={this.incrementCount}>
                    Increment
                </button>
            </section>
        );
    }
}

export default Counter;
