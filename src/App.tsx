import { useState,JSX } from 'react'
import Cookies from "js-cookie"
import './index.css'
function  App() {
    

  return (
   <> <div>
      <h1>Nexus Finance</h1>
      <h2>Добро пожаловать на страницу</h2>   
    </div>
    <section>
    <a href="" target="_blank" rel="noreferrer">
    <button type='button'>Вход по номеру карты</button>
    </a>
    <a href="https://google.com" target="_blank" rel="noreferrer">
    <button type='button'>По логину и паролю</button>
    </a>
    <a href="https://google.com" target="_blank" rel="noreferrer">
    <button type='button'>По Q коду</button>
    </a>
    <a href="https://google.com" target="_blank" rel="noreferrer">
    <button type='button'>По телефону и паролю</button>
    </a>
    </section>
   </>  );
}
export default App;
