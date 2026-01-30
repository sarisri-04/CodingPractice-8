// Write your code here.
import {useState} from 'react'
import './index.css'

const LettersCalculator = () => {
  const [text, setText] = useState('')
  const onChangeText = event => {
    setText(event.target.value)
  }
  return (
    <div className="app-container">
      <div className="text-container">
        <h1 className="heading">Calculate the Letters you enter</h1>
        <label htmlFor="text" className="description">
          Enter the phrase
        </label>
        <input
          id="text"
          type="text"
          className="input-text"
          placeholder="Enter the phrase"
          value={text}
          onChange={onChangeText}
        />
        <p className="button">No.of letters: {text.length}</p>
      </div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
        className="image-container"
        alt="letters calculator"
      />
    </div>
  )
}
export default LettersCalculator
