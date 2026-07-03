import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// .programs{
//     margin: 80px auto;
//     width: 90%;
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
// }

// .program img{
//     width:100%;
//     border-radius: 10px;
//     display: block;
// }

// .program{
//     flex-basis: 31%;
// }