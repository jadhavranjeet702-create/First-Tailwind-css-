import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <>
    

    <div className="min-h-screen bg-gray-900"></div>
   <div className="border-4 flex flex-col
  h-[500px] w-[350px]
  mx-auto absolute top-1/2 left-1/2
  -translate-x-1/2 -translate-y-1/2
  rounded-xl bg-cyan-950">

  {/* Header */}
  <p className="rounded-xl text-2xl border-2 h-10
    flex justify-center items-center
    text-blue-400 bg-sky-900">
    😎 Chatbot
  </p>

  {/* Chat messages */}
  <div className=" w-60 flex-1 p-3 ">

    <p className="border-2 border-gray-500 bg-emerald-950 text-white p-2 rounded-t-lg ">
      Hello! How can I help you?
    </p>

    <div className="absolute inset-y-28  inset-x-67 right-0 size-16">
  <p className="bg-emerald-950 border-2 border-gray-500 text-white p-2 rounded-l-lg flex justify-center">
    hii
  </p>
</div>

  </div>

  

  {/* Input section */}
  <div className="flex gap-2 p-2">

    <input
      type="text"
      placeholder="Type message..."
      className="w-full p-2 rounded-lg bg-gray-800
      text-white outline-none"
    />

    <button className="bg-sky-700 border-2 border-gray-500 text-white px-4 rounded-lg">
      Send
    </button>

  </div>

</div>
 </>
  )
}


export default App