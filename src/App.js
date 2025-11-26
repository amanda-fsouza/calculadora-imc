import { useState } from 'react';
import imcImage from "./assets/images/imc.png";
import './app.css';

export default function App(){
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [mensagem, setMensagem] = useState('');

  function calcularImc(){
    const alt = altura / 100;
    const imc = peso / (alt * alt);

    if(imc < 18.6){
      setMensagem("IMC: " + imc.toFixed(2) + "\nVocê está abaixo do peso!")
    }
    else if(imc >= 18.6 && imc < 24.9){
      setMensagem("IMC: " + imc.toFixed(2) + "\nPeso ideal!")
    }
    else if(imc >= 24.9 && imc < 34.9){
      setMensagem("IMC: " + imc.toFixed(2) + "\nVocê está levemente acima do peso!")
    }
    else if(imc > 34.9){
      setMensagem("IMC: " + imc.toFixed(2) + "\nCuidado Obesidade!")
    } 
  }

  return (
  <div className="container">

    {/* Lado Esquerdo — Imagem */}
    <div className="img">
      <img src={imcImage} className="imc-image" alt="Imagem IMC" />
    </div>

    {/* Lado Direito — Calculadora */}
    <div className="calculadora">
      <h1>Calculadora IMC</h1>

      <div className="area-input">

        <label htmlFor="peso">Peso em kg</label>
        <div className="input-wrapper">
          <i className="fa-solid fa-weight-hanging"></i>
          <input 
            type="text"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
          <span>
            kg
          </span>
        </div>

        <label htmlFor="altura">Altura em cm</label>
        <div className="input-wrapper">
          <i className="fa-solid fa-ruler"></i>
          <input 
            type="text"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
          />
          <span>
            cm
          </span>
        </div>

        <button onClick={calcularImc}>Calcular</button>
      </div>

      <div className='resultados'>
        <span>
          {mensagem}
        </span>
      </div>
    </div> 
  </div>
  )
}