function Botui() {
  return (
    <div
  className="min-h-screen flex items-center justify-center p-4 bg-cover bg-center"
  style={{ backgroundImage: "url('https://www.shutterstock.com/shutterstock/videos/4029844155/thumb/1.jpg?ip=x480')" }}
>

      {/* Chatbot */}
      <div className="w-full max-w-md h-[500px]
  bg-white/10
  backdrop-blur-md
  border border-white/20
  rounded-2xl
  shadow-2xl
  overflow-hidden">

        {/* Header */}
        <div className="bg-[#060f1e] text-white p-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            {/* Bot Icon */}
            <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center">
              🤖
            </div>

            <div>
              <h2 className="text-xs !text-white">
                  AI Chatbot
                </h2>
              <p className="text-xs text-blue-600">Online</p>
            </div>

          </div>

          {/* Online Dot */}
          <div className="w-3 h-3 bg-green-400 rounded-full"></div>

        </div>


        {/* Messages */}
        <div className="h-[390px] p-4 overflow-y-auto space-y-4">

          {/* Bot Message */}
          <div className="flex gap-2">

            <div className="w-7 h-7 bg-blue-900 rounded-full flex items-center justify-center">
              🤖
            </div>

            <div className="bg-[#112240] text-slate-200 px-4 py-2 rounded-2xl rounded-tl-none">
              Hello! How can I help you today?
            </div>

          </div>


          {/* User Message */}
          <div className="flex justify-end">

            <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-none">
              Show me the navy blue theme UI.
            </div>

          </div>


          {/* Bot Message */}
          <div className="flex gap-2">

            <div className="w-7 h-7 bg-blue-900 rounded-full flex items-center justify-center">
              🤖
            </div>

            <div className="bg-[#112240] text-slate-200 px-4 py-2 rounded-2xl rounded-tl-none">
              Here is the navy blue chatbot UI.
            </div>

          </div>

        </div>


        {/* Input Area */}
<div className="bg-[#060f1e] p-3 flex gap-2 -translate-y-14">

  <input
    type="text"
    placeholder="Type a message..."
    className="flex-1 bg-[#112240] text-white px-4 py-2 rounded-full border border-slate-700 outline-none"
  />

  <button
    className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-500"
  >
    Send
  </button>

</div>

      </div>

    </div>
  );
}

export default Botui;