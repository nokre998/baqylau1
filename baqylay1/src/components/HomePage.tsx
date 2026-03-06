// import { ArrowRightIcon, ChevronDownIcon } from "@heroicons/react/16/solid"
// import iconimage from "../assets/icon.svg"
// import iconimage2 from "../assets/icon2.svg"

// export const HomePage = () => {
//     return (
//         // <div className="flex justify-center items-center">
//         //     <div>LEFT</div>
//         //     <div>RIGHT</div>
//         // </div>
//         <div className="min-h-screen bg-[#043873]">
//             <div className="flex flex-row text-white justify-between items-center p-16 ">
//                 <div className="flex gap-3 items-center"> 
//                     <img src = {iconimage}/>
//                     <div className="text-2xl font-[700]">whitepace</div>

//                 </div>
//                 <div className="flex justify-between gap-3">
//                     <div className="flex "> <div>Products</div> <div><ChevronDownIcon className="w-7 h-7"/></div> </div>
//                     <div className="flex"> <div>Solutions</div> <div><ChevronDownIcon className="w-7 h-7"/></div> </div>
//                     <div className="flex"> <div>Resources</div> <div><ChevronDownIcon className="w-7 h-7"/></div> </div>
//                     <div className="flex"> <div>Pricing</div> <div><ChevronDownIcon className="w-7 h-7"/></div> </div>
//                 </div>
//                 <div className="flex gap-3">
//                     <button className="bg-[#FFE492] px-4 py-2 text-[#043873] rounded-lg">Login</button>
//                     <button className="bg-[#4F9CF9] px-4 py-2 text-white rounded-lg">Try Whitepace Free</button>
//                     </div>                    

//             </div>


//             <div className="flex flex-row items-center justify-between text-white px-16 py-20 gap-10">
//                 <div className="flex flex-col gap-9 max-w-xl">
//                     <div className="flex text-5xl font-[700]">Get More Done with whitespace</div>
//                     <div className="flex">Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks</div>
//                     <button className="bg-[#4F9CF9] px-4 py-2 rounded-lg flex gap-2 self-start">
//                         Try Whitepace Free
//                         <ChevronDownIcon className="w-5 h-5"/>
//                     </button>
//                 </div>
                
//                 <div className=" flex flex-col relative">
//                     <img
//                     src = "https://img.goodfon.ru/wallpaper/big/9/3e/smaily-shariki-sinie-zheltyi-ulybki-rozhitsy-nastroenie.webp"
//                     className="w-full h-auto rounded-lg shadow-lg"/>
//                 </div>
//             </div>
//     <div className="min-h-screen bg-white">
//         <div className="flex flex-row items-center justify-between px-16 py-50 gap-10">
//             <div className=" flex flex-col gap-9 max-w-xl ">
//                 <div className="flex text-6xl font-[700]"> Project Management</div>
//                 <div className="flex">Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.</div>
//                 <button className="bg-[#4F9CF9] text-white px-6 py-4 rounded-lg flex gap-2 self-start">
//                         Get started
//                         <ArrowRightIcon className="w-5 h-5"/>
//                 </button>
//             </div>
//             <div className="flex flex-row bg-[#C4DEFD] gap-10 px-70 py-50 self-end"></div>        
//         </div>
//         <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto p-8 min-h-[500px] gap-12">
      
//       {/* ЛЕВАЯ ЧАСТЬ: Иллюстрация на div-ах */}
//       <div className="relative w-[400px] h-[400px] flex items-center justify-center">
        
//         {/* Внешний круг (пунктир) */}
//         <div className="absolute w-full h-full border-2 border-dashed border-blue-100 rounded-full"></div>
        
//         {/* Внутренний круг (пунктир) */}
//         <div className="absolute w-[60%] h-[60%] border-2 border-dashed border-blue-100 rounded-full"></div>

//         {/* Центральная иконка */}
//         <div className="relative z-10 w-16 h-16 bg-white rounded-xl shadow-xl flex items-center justify-center border border-gray-50">
//           <div className="w-9 h-9 rounded-sm flex flex-col items-center justify-center">
//                     <img src = {iconimage2}/>
//           </div>
//         </div>

//         {/* ТОЧКИ (Позиционирование через top/left/right) */}
//         {/* Внутренний радиус */}
//         <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-8 h-8 bg-green-400 rounded-full"></div>
//         <div className="absolute top-1/2 left-[20%] -translate-y-1/2 w-10 h-10 bg-blue-400 rounded-full"></div>
//         <div className="absolute top-1/2 right-[20%] -translate-y-1/2 w-10 h-10 bg-blue-400 rounded-full"></div>
//         <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-10 h-10 bg-orange-300 rounded-full"></div>

//         {/* Внешний радиус */}
//         <div className="absolute top-[8%] left-[25%] w-10 h-10 bg-yellow-400 rounded-full shadow-sm"></div>
//         <div className="absolute top-[15%] right-[15%] w-10 h-10 bg-blue-500 rounded-full"></div>
//         <div className="absolute top-[45%] left-[-5%] w-10 h-10 bg-red-400 rounded-full"></div>
//         <div className="absolute bottom-[8%] left-[22%] w-10 h-10 bg-blue-500 rounded-full"></div>
//         <div className="absolute bottom-[25%] right-[5%] w-10 h-10 bg-green-400 rounded-full"></div>
//       </div>

//       {/* ПРАВАЯ ЧАСТЬ: Текст */}
//       <div className="flex-1 max-w-lg">
//         <div className="relative inline-block mb-4">
//           <h1 className="text-6xl font-bold text-slate-900 relative z-10">
//             Work together
//           </h1>
//           {/* Желтый мазок под текстом */}
//           <div className="absolute bottom-2 right-0 w-[200px] h-3 bg-yellow-200 rounded-full -rotate-1"></div>
//         </div>

//         <p className="text-slate-600 text-lg mb-8 leading-relaxed">
//           With whitespace, share your notes with your colleagues and collaborate on them. 
//           You can also publish a note to the internet and share the URL with others.
//         </p>

//         <div className="flex items-center px-6 py-3 text-white transition-all group">
//             <button className="bg-[#4F9CF9] px-6 py-4 rounded-md flex gap-2 self-start">
//                         Try it now
//                         <ArrowRightIcon className="w-4 h-4"/>
//             </button>
//         </div>
//       </div>
        
//     </div>
//     </div>
    

//     </div>
//     );
// }

import { ChevronDownIcon, ArrowRightIcon } from "@heroicons/react/16/solid";
import iconimage from "../assets/icon.svg";
import iconimage2 from "../assets/icon2.svg";

export const HomePage = () => {
  return (
    <div className="w-full overflow-x-hidden">
      {/* СИНЯЯ ЧАСТЬ */}
      <div className="min-h-screen bg-[#043873]">
        {/* NAVBAR */}
        <div className="flex flex-col gap-6 px-6 py-6 text-white md:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-8">
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <img src={iconimage} alt="logo" className="w-8 h-8 md:w-auto md:h-auto" />
            <div className="text-xl font-bold md:text-2xl">whitepace</div>
          </div>

          {/* MENU */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6">
            <div className="flex items-center gap-1">
              <div>Products</div>
              <ChevronDownIcon className="w-5 h-5" />
            </div>

            <div className="flex items-center gap-1">
              <div>Solutions</div>
              <ChevronDownIcon className="w-5 h-5" />
            </div>

            <div className="flex items-center gap-1">
              <div>Resources</div>
              <ChevronDownIcon className="w-5 h-5" />
            </div>

            <div className="flex items-center gap-1">
              <div>Pricing</div>
              <ChevronDownIcon className="w-5 h-5" />
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <button className="rounded-lg bg-[#FFE492] px-4 py-2 text-[#043873]">
              Login
            </button>
            <button className="rounded-lg bg-[#4F9CF9] px-4 py-2 text-white">
              Try Whitepace Free
            </button>
          </div>
        </div>

        {/* HERO */}
        <div className="flex flex-col gap-10 px-6 py-10 text-white md:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-20">
          {/* LEFT TEXT */}
          <div className="flex max-w-xl flex-col gap-6">
            <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
              Get More Done with whitespace
            </h1>

            <p className="text-sm leading-7 md:text-base">
              Project management software that enables your teams to collaborate,
              plan, analyze and manage everyday tasks
            </p>

            <button className="inline-flex w-fit items-center gap-2 self-start rounded-lg bg-[#4F9CF9] px-4 py-2">
              Try Whitepace Free
              <ChevronDownIcon className="w-5 h-5" />
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full lg:w-1/2">
            <img
              src="https://img.goodfon.ru/wallpaper/big/9/3e/smaily-shariki-sinie-zheltyi-ulybki-rozhitsy-nastroenie.webp"
              alt="hero"
              className="mx-auto w-full max-w-md rounded-lg shadow-lg lg:max-w-full"
            />
          </div>
        </div>
      </div>

      {/* БЕЛАЯ ЧАСТЬ */}
      <div className="bg-white">
        {/* PROJECT MANAGEMENT */}
        <div className="flex flex-col gap-10 px-6 py-12 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-20">
          {/* TEXT */}
          <div className="flex max-w-xl flex-col gap-6">
            <h2 className="text-3xl font-bold text-black md:text-4xl lg:text-6xl">
              Project Management
            </h2>

            <p className="text-sm leading-7 text-black md:text-base">
              Images, videos, PDFs and audio files are supported. Create math
              expressions and diagrams directly from the app. Take photos with
              the mobile app and save them to a note.
            </p>

            <button className="inline-flex w-fit items-center gap-2 self-start rounded-lg bg-[#4F9CF9] px-6 py-3 text-white md:py-4">
              Get started
              <ArrowRightIcon className="w-5 h-5" />
            </button>
          </div>

          {/* BLUE BLOCK */}
          <div className="h-64 w-full rounded-xl bg-[#C4DEFD] md:h-80 lg:h-[350px] lg:w-[500px]"></div>
        </div>

        {/* WORK TOGETHER */}
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-12 px-6 py-12 md:px-10 md:py-16 lg:flex-row lg:px-16 lg:py-20">
          {/* LEFT ILLUSTRATION */}
          <div className="relative flex h-[280px] w-[280px] items-center justify-center sm:h-[320px] sm:w-[320px] md:h-[400px] md:w-[400px]">
            {/* outer circle */}
            <div className="absolute h-full w-full rounded-full border-2 border-dashed border-blue-100"></div>

            {/* inner circle */}
            <div className="absolute h-[60%] w-[60%] rounded-full border-2 border-dashed border-blue-100"></div>

            {/* center icon */}
            <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-gray-50 bg-white shadow-xl md:h-16 md:w-16">
              <div className="flex h-8 w-8 items-center justify-center rounded-sm md:h-9 md:w-9">
                <img src={iconimage2} alt="icon" />
              </div>
            </div>

            {/* inner dots */}
            <div className="absolute top-[20%] left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-green-400 md:h-8 md:w-8"></div>
            <div className="absolute top-1/2 left-[20%] h-7 w-7 -translate-y-1/2 rounded-full bg-blue-400 md:h-10 md:w-10"></div>
            <div className="absolute top-1/2 right-[20%] h-7 w-7 -translate-y-1/2 rounded-full bg-blue-400 md:h-10 md:w-10"></div>
            <div className="absolute bottom-[20%] left-1/2 h-7 w-7 -translate-x-1/2 rounded-full bg-orange-300 md:h-10 md:w-10"></div>

            {/* outer dots */}
            <div className="absolute top-[8%] left-[25%] h-7 w-7 rounded-full bg-yellow-400 shadow-sm md:h-10 md:w-10"></div>
            <div className="absolute top-[15%] right-[15%] h-7 w-7 rounded-full bg-blue-500 md:h-10 md:w-10"></div>
            <div className="absolute top-[45%] left-[-2%] h-7 w-7 rounded-full bg-red-400 md:left-[-5%] md:h-10 md:w-10"></div>
            <div className="absolute bottom-[8%] left-[22%] h-7 w-7 rounded-full bg-blue-500 md:h-10 md:w-10"></div>
            <div className="absolute right-[5%] bottom-[25%] h-7 w-7 rounded-full bg-green-400 md:h-10 md:w-10"></div>
          </div>

          {/* RIGHT TEXT */}
          <div className="max-w-lg">
            <div className="relative mb-4 inline-block">
              <h2 className="relative z-10 text-3xl font-bold text-slate-900 md:text-4xl lg:text-6xl">
                Work together
              </h2>

              <div className="absolute right-0 bottom-1 h-2 w-[120px] -rotate-1 rounded-full bg-yellow-200 md:bottom-2 md:h-3 md:w-[200px]"></div>
            </div>

            <p className="mb-8 text-base leading-relaxed text-slate-600 md:text-lg">
              With whitespace, share your notes with your colleagues and
              collaborate on them. You can also publish a note to the internet
              and share the URL with others.
            </p>

            <button className="inline-flex items-center gap-2 rounded-md bg-[#4F9CF9] px-6 py-3 text-white md:py-4">
              Try it now
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};