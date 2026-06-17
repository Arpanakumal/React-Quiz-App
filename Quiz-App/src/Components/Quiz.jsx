import React, { useState } from 'react';
import './quiz.css';
import { data } from '../assets/data';

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const questions = data[index];

  const checkAns = (option) => {
    if (!lock) {
      setSelected(option);
      setLock(true);

      if (option === questions.answer) {
        setScore((prev) => prev + 1);
      }
    }
  };

  const nextQuestion = () => {
    if (!lock) return;

    if (index < data.length - 1) {
      setIndex(index + 1);
      setSelected(null);
      setLock(false);
    } else {
      setResult(true);
    }
  };

  const reset = () => {
    setIndex(0);
    setSelected(null);
    setLock(false);
    setScore(0);
    setResult(false);
  };

  return (
    <div className='container'>
      <h1>Quiz App</h1>
      <hr />

      {result ? (
        <div className="result">
          <h2>Quiz Finished</h2>
          <h3>
            Your Score: {score} out of {data.length}
          </h3>

          <button onClick={reset}>Reset</button>
        </div>
      ) : (
        <>
          <h2>
            {index + 1}. {questions.question}
          </h2>

          <ul>
            {questions.options.map((option, i) => (
              <li
                key={i}
                onClick={() => checkAns(option)}
                className={
                  !lock
                    ? ""
                    : option === questions.answer
                      ? "correct"
                      : option === selected
                        ? "wrong"
                        : ""
                }
              >
                {option}
              </li>
            ))}
          </ul>

          <button onClick={nextQuestion}>Next</button>

          <div className="index">
            Question {index + 1} / {data.length}
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;