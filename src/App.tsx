import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Input } from "@/components/ui/input"
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='page'>
      <div>
        <h1>
          Ornatus Acessorios
        </h1>
      </div>

      <div className='form'>
        <Input type="text" placeholder='Nome do dono' />
        <Input type="text" placeholder='Telefone' />
        <Input type="text" placeholder='Telefone 2' />
        <textarea rows={5} placeholder='Observações sobre o pet' />
        <button>Enviar</button>

      </div>

      
    </div>
  )
}

export default App
