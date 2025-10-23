import React from "react"
import Card from "./components/Card"
import porfolio from "./assets/porfolio.jpg"
import { FaXTwitter, FaLinkedin, FaDiscord, FaFacebook, FaWebflow } from "react-icons/fa6"
import  react from './assets/tech/react.svg'
import javascript  from './assets/tech/js.svg'
import tailwind  from './assets/tech/tailwind.svg'
import nodejs from './assets/tech/nodejs.svg'
import figma  from './assets/tech/figma.svg'
import vscode from './assets/tech/vscode.svg'



function App() {

  const Tools = [figma, vscode]
  const techs = [react, javascript, tailwind, nodejs]

  const socials = [
    { name: 'twitter', icon: <FaXTwitter />, color:'text-white-500' },
    { name: 'linkedin', icon: <FaLinkedin /> , color:'text-red-500'},
    { name: 'Discord', icon: <FaDiscord />, color:'text-purple-500' },
    { name: 'WebFlow', icon: <FaWebflow />, color:'text-cyan-500' },
  ]

  const services = ['web development', 'ui/ux', 'frontend', 'backend','mobile development' ]
  return (
    <div className="bg-slate-950 min-h-screen w-full h-full flex  items-center justify-center ">
      <div className="w-[95vw] sm:w-[50vw]  flex flex-col items-center justify-center p-4 gap-3">
        <div className="flex flex-col lg:flex-row lg:h-30 items-center gap-3 w-full lg:justify-between">
          <Card className={"w-full lg:w-[80%]"}>
            <h3 className="text-white capitalize text-2xl font-semibold ">
              hey, I'm Remy
            </h3>
            <p className="text-gray-500 text-sm ">
              Frontend web developer @RemyStack
            </p>
          </Card>
          <Card width={""}>
            <div className="lg:w-50 lg:h-50 overflow-hidden">
              <img
                src={porfolio}
                alt="porfolio"
                className="object-cover w-full h-full"
              />
            </div>
          </Card>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full">
          {socials.map((social) => (
            <Card
              key={social.name}
              className={"flex items-center justify-center"}
            >
              <h3
                className={`text-white/50 cursor-pointer p-2 text-4xl ${social.name === "twitter" ? "hover:text-white" : social.name === "linkedin" ? "hover:text-blue-500" : social.name === "Discord" ? "hover:text-purple-500" : "hover:text-cyan-500"} duration-200 `}
              >
                {social.icon}
              </h3>
            </Card>
          ))}
        </div>

        <div className="w-full">
          <Card>
            <div className="">
              <header className="text-white text-lg capitalize mb-4">
                services
              </header>
              <section className="flex flex-wrap shrink-0 gap-6 items-center justify-center">
                {services.map((serv, idx) => (
                  <p
                    key={idx}
                    className="bg-slate-400/70 rounded-md p-2 text-white w-full md:w-fit capitalize"
                  >
                    {serv}
                  </p>
                ))}
              </section>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full ">
          <Card >
            <header className="text-white text-lg capitalize mb-4">
              Tools i use
            </header>
            <section className="flex flex-wrap shrink-0 gap-6 items-center justify-center">
              {Tools.map((tool, idx) => (
                <img key={idx} src={tool} alt={tool} className="w-10 h-10" />
              ))}
            </section>
          </Card>
          <Card>
            <header className="text-white text-lg capitalize mb-4">
              Tech Stack
            </header>
            <section className="flex flex-wrap shrink-0 gap-6 items-center justify-center">
              {techs.map((tech, idx) => (
                <img key={idx} src={tech} alt={tech} className="w-10 h-10" />
              ))}
            </section>
          </Card>
          <Card>
            <section className="mb-5 space-y-2">
              <header className="text-2xl text-white">
                Let's collab !
              </header>
              <p className="text-sm text-slate-300 capitalizeß">Let's turn your idea into reality with my coding experience</p>
            </section>
            <a href="https://x.com/@Remy_Stack" target="_blank" rel="noopener noreferrer" className="capitalize rounded-md px-3 py-1 text-white self-baseline border border-double border-white bg-slate-400/70 cursor-pointer hover:bg-slate-100 duration-200 ease-in-out hover:text-slate-400">
              send a message
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default App
