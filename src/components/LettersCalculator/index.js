import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {inputText: ''}

  onChangeInputText = event => {
    const {value} = event.target
    this.setState({inputText: value})
  }

  render() {
    const {inputText} = this.state
    return (
      <div className="bg-container">
        <div className="container">
          <div className="calci-container">
            <h1 className="main-heading">Calculate the Letters you enter</h1>
            <label htmlFor="phraseText" className="description">
              Enter the phrase
            </label>
            <input
              type="text"
              id="phraseText"
              placeholder="Enter the phrase"
              value={inputText}
              onChange={this.onChangeInputText}
              className="input-bar"
            />
            <p className="letters-count">No.of letters:{inputText.length} </p>
          </div>
        </div>
        <img
          src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
          alt="letters calculator"
          className="calculator-image"
        />
      </div>
    )
  }
}

export default LettersCalculator
