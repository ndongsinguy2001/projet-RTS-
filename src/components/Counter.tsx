import React, { Component } from "react";

type CounterState = {
  count: number;
};

class Counter extends Component<{}, CounterState> {
  state: CounterState = {
    count: 0,
  };

  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-white p-6 rounded-xl shadow-lg border border-indigo-100 max-w-md mx-auto">
        <div className="flex flex-col items-center space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Compteur</h2>
            <p className="text-gray-600">Cliquez pour incrémenter</p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-inner border">
            <span className="text-5xl font-bold text-indigo-600 block text-center">
              {this.state.count}
            </span>
          </div>
          
          <button
            onClick={this.increment}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-50"
          >
            <span className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              Incrémenter
            </span>
          </button>
          
          <div className="text-sm text-gray-500 mt-2">
            Clics : {this.state.count}
          </div>
        </div>
      </div>
    );
  }
}

export default Counter;