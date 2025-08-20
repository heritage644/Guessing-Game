import Header from "./components/header.jsx"
import Status from "./components/status.jsx"
import './index.css'
import React from "react"
import Languages from "../languages.js"
import clsx from "clsx"
import {  getRandomWord } from "../words.js"
import  getFarewellText from "../utils.js"
import languages from "../languages.js"
import Confetti from "react-confetti"
function App() {

  const [guessedLetters, setGuessedLetters] = React.useState([])

  const [currentWord, setCurrentWord] = React.useState(  getRandomWord())
///when you click on the mini keyboard it displays
const rightLetters = guessedLetters.filter(
  letter=>  letter && currentWord.includes(letter)
)
///

const numberOfGuessLeft = languages.length-1
const wrongLetters =  guessedLetters.filter(
  letter=> letter && !currentWord.includes(letter)
)
const wrongGuessCount = wrongLetters.length
///derived value
///static values
/// check if game has ended
const isWin = rightLetters.length === currentWord.length ? "game won" : ""
console.log(isWin)
const isGameOver = wrongGuessCount ===  numberOfGuessLeft ? "game over" : ""


////


function addGuessedLetter (letter){
setGuessedLetters(preValues =>
     preValues.includes(letter) ? 
      preValues : 
       [...preValues, letter]
)
}
/// game is ended restart the game
 function restartGame (){
setCurrentWord(getRandomWord())
setGuessedLetters([])
 }



const alphabets ="abcdefghijklmnopqrstuvwxyz"


const buttonDisplay =  alphabets.split("").map(letter => {
  const isGuessed = guessedLetters.includes(letter)
  const isCorrect = isGuessed && currentWord.includes(letter)
const isWrong = isGuessed && !currentWord.includes(letter)
/// dynamic class names using clsx

const classMame =  clsx({
  correct:isCorrect,
  wrong : isWrong
})


return  (
  
  <button 
className={classMame}
   onClick={ () => addGuessedLetter(letter)}
   disabled={isWin || isGameOver}
   aria-disabled={guessedLetters.includes(letter)}
   aria-label={`letter ${letter}`}
    key={letter}
    >
      {letter.toUpperCase()}
      
      </button>
)
///this ends it

})

const toMap = currentWord.split("") 

const mappedWord = toMap.map((mapped,index) => {
 const shouldRevealLetter = isGameOver || guessedLetters.includes(mapped)
const letterClassName= clsx(
  isGameOver && !guessedLetters.includes(mapped) && 'missed-letters'
)
 return(
 <span  className={letterClassName}  key ={index}>
  {shouldRevealLetter ? mapped.toUpperCase() : ""}
  </span>
  )})
 
  
  function mappedFunction (index){
 const currentLetter = currentWord[index];
 if (isGameOver) {
  return currentLetter;
 } else {
  return guessedLetters.includes(currentLetter) ? currentLetter :"_";
 }

}
/// to determine lost languages 

 const getLanguageArray = Languages .map((newLanguage, index)=> {
   const styles = {
      backgroundColor : newLanguage.background,
      color : newLanguage.color 
    }

const languageIsLost = index < wrongGuessCount

const classNames = clsx ({
  Lost : languageIsLost
})
  return (
     <span className={classNames}
      key={newLanguage.name} 
      style={styles}>
        {newLanguage.name} 
        </span>
  )
 }
 )
 /// function to display wrong guess count
///try to display a farewell message here

const lostLanguage =guessedLetters[guessedLetters.length-1]  ;
const fareWell = !isGameOver && lostLanguage && ( !currentWord.includes(lostLanguage)
 ? getFarewellText(Languages[wrongGuessCount-1]): null)


///new section



/// to reveal letters after game is lost




  return (
    <>
<main>

   <Header />
 {isWin && <Confetti
 recycle={false}
 numberOfPieces={3000}
 />}
 <Status  wonGame={isWin}
 lostGames = {isGameOver}
 fareWell ={fareWell}
 lostLanguage={lostLanguage}
 />
 
 <section className="flex">
  {getLanguageArray}
 </section>
<section className="flexer">
  {mappedWord}
</section>
{/* Combined visually hidden aria live region for status updates */}
<section className="sr-only"  aria-live="polite" role="status">
<p>
  {currentWord.includes(lostLanguage) ? 
  `correct! The Letter ${lostLanguage} is in the word` :
  `Sorry the letter${lostLanguage} is not in the word`}
  You have { numberOfGuessLeft } attempts left
</p>
<p>
  currentWord: {currentWord.split("").map(letter =>
  guessedLetters.includes(letter) ? letter + ".": "blank"
 ).join(" ")}
</p>
</section>
  <section className="buttonAid">
    {buttonDisplay}
  
  </section>
<div className="sixth">
   { isGameOver || isWin ? <button className="fifth" onClick={restartGame}>New Game</button>: ""}
   </div>
</main>
    </>
  )
}

export default App
