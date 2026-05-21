import { useState } from 'react'
import Header from './components/Header'
import { Teste,Prova } from './components/Teste'
import Aula from './Aula'
import Node from './components/Mista'
import Nota from './components/Mais'
import Color from './components/Coesao'



function App() {
  

  return (
    <>
    <h2>ola</h2>
    <div className="App">
      <Teste logado={"Ola pessoal"}  />

    </div>
    <Header/>
    <Nota  Notastylo={"PICHICHI"}/>
    <Prova/>
    <Aula joice={"joice"} />
   <Node
   estilo={"sudoplay"}
   />
   <Color   colonio={"subway surfers go!"}/>
    </>

  )
}

export default App
