import React, { useState, useRef } from "react";
import ResultModal from "./ResultModal.js";

export default function TimeChallenge(props) {

  const [timeRemain, setTimeRemain] = useState(props.targetTime * 1000);
  const timer = useRef();
  const dialog = useRef();

  const timerIsActive = timeRemain > 0 && timeRemain < props.targetTime * 1000;

  if (timeRemain <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }
  
    function handleReset() {
    setTimeRemain(props.targetTime * 1000);
  }
  
    function handleStart() {
    timer.current = setInterval(() => {
      setTimeRemain(prevTimeRemain => prevTimeRemain - 10);
    }, 10);
  }

  function handleStop() {
    dialog.current.open();
    clearInterval(timer.current);
  }

  return (
    <>
          <ResultModal ref={dialog} targetTime={props.targetTime} result="lost" remainingTime={timeRemain} onReset={handleReset} />
      <section className="challenge">
        <h2>{props.title}</h2>
        <p className="challenge-time">
          {props.targetTime} second{props.targetTime > 1 ? "s" : ""}
        </p>
        <button onClick={timerIsActive ? handleStop : handleStart}>
          {timerIsActive ? "Stop" : "Start"} Challenge
        </button>
        <p className={timerIsActive ? "active" : null}>
          {timerIsActive ? "Time is running..." : "Time inactive"}
        </p>
      </section>
    </>
  );
}

//SINTASSI PER VERSIONI PIù VECCHIE DI REACT

//in versioni più vecchie di react bisognava avvolgere la funzione in una fornita da react tramite import {forwardRef} from 'react' e poi scrivendo const ResultModal = forwardRef(function ResultModale({result, target time}, ref)){ return (...)}
