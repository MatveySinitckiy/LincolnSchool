import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  return (
    <>
    <div className='w-full border-b-1 h-[6vh] border-b-neutral-300' >
      <div className='flex flex-row  h-full items-center justify-evenly md:justify-between p-[3vmin] md:w-[32%]' >
        <button className='b-h font-lora' >Home</button>
        <button className='b-h font-lora' >Details</button>
        <button className='b-h font-lora' >News</button>
        <button className='b-h font-lora' >Contact</button>
      </div>
    </div>
    <div className='w-[95%] md:h-[5vh]  p-[5vmin] md:p-[0] hover:cursor-pointer hover:bg-neutral-600 transition-all hover:shadow-2xl hover:text-white bg-orange-100/80 brightness-90 mt-[3vh] rounded-2xl mx-auto flex flex-col md:flex-row items-center justify-between' >
    <p className='p-[1.25vmin] text-2xs font-uniq text-center md:text-start md:text-[1vmax]' >Announcement: Spring ASB Election is now live for voting!</p>
    <button className='font-uniq md:text-2xs text-xl px-[3.25vmin] underline' >Survey here</button></div>
    <div className='flex  flex-col'> 
      <p className='text-center mt-[8vh] font-lora text-xl' >Committed to all students in need</p>
      <h1 className='text-center mt-[3vh] font-lora text-4xl md:text-7xl' >Lincoln High School Speech and Debate Club</h1>
      <button className='mt-[3vh] font-uniq text-2xl underline' >Join us</button>
      <img src='./library.jpg' className='h-[35vh] md:h-[85vh] mb-[5vh] mt-[5vh]' ></img> </div>
      <div><h1 className='text-center font-lora text-6xl mt-[15vh]' >What We Do</h1>
      <p className='text-center font-uniq mt-[2.5vh] md:mt-[13.5vh]' >Club Details</p>
      <p className='text-center font-lora mt-[2.5vh] w-[90%] md:w-[50%] mx-auto text-clip text-xl py-[3vh] md:py-[0] md:text-4xl' >Speech and Debate is where you'll learn to think critically, speak confidently, and engage in exciting competitions. Here's everything you need to know:</p>
      <div className='w-[60.5%] h-[55vh] mt-[7.5vh] mx-auto mb-[7.5vh] gap-[8.5vw] md:gap-[5vw] grid grid-cols-1 md:grid-cols-2 md:grid-rows-2' >
        <div className='flex items-center text-center justify-center flex-col' >
        <p className='font-uniq p-[3vmin]' >What:</p>
        <h1 className='font-lora text-4xl text-clip' >Ready to find your voice?</h1>
        <p className='font-uniq text-clip mt-[1vh]' >This is safe place to hone your skills with like-minded peers</p>

        </div>
        <div className='flex items-center text-center justify-center flex-col' >
        <p className='font-uniq p-[3vmin]' >Who:</p>
        <h1 className='font-lora text-4xl text-clip' >All Lincoln High students</h1>
        <p className='font-uniq text-clip mt-[1vh]' >Everyone, in any grade, is welcome to join.</p>
        </div>
         <div className='flex items-center text-center justify-center flex-col' >
        <p className='font-uniq p-[3vmin]' >When:</p>
        <h1 className='font-lora text-4xl text-clip' >Wednesday, 3:30-4:30pm</h1>
        <p className='font-uniq text-clip mt-[1vh]' >You’ll be out in time for the late bus home.</p>
        </div>
         <div className='flex items-center text-center justify-center flex-col' >
        <p className='font-uniq p-[3vmin]' >Where:</p>
        <h1 className='font-lora text-4xl text-clip' >Room 204</h1>
        <p className='font-uniq text-clip mt-[1vh]' >We meet in Mr. Smith’s room. He’s our teacher sponsor.</p>
        </div>
        
        
        </div></div>
        <div>
          <img src='./chairs.jpg' className='w-[80%] md:h-[60vh] mt-[50vh] md:mt-[20vh]  mx-auto rounded-4xl' ></img>
        </div>

        <div>
          <h1 className='text-6xl text-center mt-[12vh] font-lora' >Latest news</h1>
          <div className='w-[75.5%] md:h-[90vh] mx-auto grid md:grid-rows-2 gap-[5vw] md:gap-[2.5vw] grid-cols-2 mt-[5vh] mb-[5vh]' >
            <div className='border-1 p-[3vmin] flex flex-col md:flex-row justify-between items-center border-neutral-300 rounded-3xl col-span-2 row-span-1' >
            <div className='Md:w-[60%]' ><img src='./talking.jpg' className='md:w-[100%] h-[38vh] rounded-xl' ></img></div>
            <div className='md:w-[45%]' >
              <p className=' text-center py-[3.5vmin] md:py-[0]  font-uniq' >2025 Regional Results</p>
              <h1 className='text-center font-lora text-3xl md:text-5xl mt-[2vh]' >Lincoln Takes Home 1st place overall. </h1>
              <p className=' text-center  font-uniq text-black/65 mt-[3vh] px-[5vmin]' >The team took home a stunning win, claiming 3 of the top 5 spots! Big shout outs to Emily, Steve, Bryan and Lizzie.</p>
            </div>
            </div>
            <div className='border-1 border-neutral-300 rounded-3xl col-span-2 md:col-span-1 row-span-1 flex flex-col' >
            <h1 className='font-uniq text-center pt-[5.5vh] text-xl' >Upcoming event</h1>
            <h1 className='font-lora text-center py-[2.5vh] text-4xl' > 6/11 Lunch Hour Pizza</h1>
            <img src='./school.jpg' className='w-[90%] h-[23vh] py-[1vh] mx-auto rounded-2xl' ></img>
            </div>
            <div className='border-1 border-neutral-300 rounded-3xl col-span-2 md:col-span-1 row-span-1' >
              <p className='py-[2.5vh] font-uniq text-center text-xl text-black/65' >Spotlight</p>
              <img className='mx-auto rounded-full w-[35%]' src='./student.jpg' ></img>
              <h1 className='font-lora text-3xl text-center py-[1vh]' >Johnny S.</h1>
              <p className='font-uniq text-center py-[0.5vh] text-black/75' >Congrats Johnny on qualifying for Nationals!</p>
            </div>
            
          </div>
        </div>
        <div className='mt-[20vh]' >
          <h1 className='text-center font-lora text-6xl md:text-7xl' >2025 Regional Results</h1>
          <p className='font-uniq text-center md:text-xl mt-[4.5vh] text-black/65' >Scoresheets are available for download below.</p>
          <div className='w-[85%] md:w-[60%] h-[95vh] md:h-[60vh] flex items-center justify-between md:justify-center flex-col md:flex-row  mt-[5vh] mx-auto' >
            <div className='md:w-[50%] w-[100%] h-[49%] md:h-[100%]  flex flex-col' >
              <p className='font-uniq text-black/65' >Speech events</p>
              <button className='w-[100%] h-[18.8%] md:h-[10.5%] p-[0vmin] text-2xl mb-[10.5%] md:mb-[5.5%] mt-[3.5%] hover:text-black/65 transition-all font-lora border-l-1 border-l-neutral-400' >Dramatic Interpretation (DI)</button>
              <button className='w-[100%] h-[18.8%] md:h-[10.5%] p-[0vmin] text-2xl mb-[10.5%] md:mb-[5.5%] hover:text-black/65 transition-all font-lora border-l-1 border-l-neutral-400' >Duo Interpretation (DUO)</button>
               <button className='w-[100%] h-[18.8%] md:h-[10.5%] p-[0vmin] text-2xl mb-[10.5%] md:mb-[5.5%] hover:text-black/65 transition-all font-lora border-l-1 border-l-neutral-400' >Poetry (POE)</button>
               <button className='w-[100%] h-[18.8%] md:h-[10.5%] p-[0vmin] text-2xl hover:text-black/65 transition-all font-lora border-l-1 border-l-neutral-400' >Humorous Interpretation (HI)</button>
            </div>
             <div className='md:w-[50%] w-[100%] h-[49%] md:h-[100%]  flex flex-col' >
              <p className='font-uniq text-black/65' >Debate events</p>
              <button className='w-[100%] h-[10.5%] p-[0vmin] text-2xl mb-[5.5%] mt-[3.5%] hover:text-black/65 transition-all font-lora border-l-1 border-l-neutral-400' >Extemporaneous Debate (XDB)</button>
              <button className='w-[100%] h-[10.5%] p-[0vmin] text-2xl mb-[5.5%] hover:text-black/65 transition-all font-lora border-l-1 border-l-neutral-400' >Lincoln-Douglas Debate (LD)</button>
            </div>  
          </div>
        </div>
        <div className='w-full h-[60vh] relative bg-neutral-500' >
          <h1 className='absolute top-[25%] left-[5%] font-lora text-white text-4xl md:text-6xl' >Debate It. Don't Hate It. </h1>
          <h1 className='absolute bottom-[10%] left-[5%] text-uniq text-white text-xl md:text-2xl' >Lincoln High School © 2025 All Rights Reserved</h1>
          <div className='absolute bottom-[30%] left-[5%] flex items-center justify-center flex-col text-white font-uniq text-2xl' >
            <h1 className=''>hello@figma.com</h1>
            <h1 className=''>1750 Candyland Lane</h1>
            <h1>Portland, OR 97205</h1>
            <h1>(646) 555-4567</h1>
          </div>
        </div>
        <div className='w-full h-[20vh] bg-black flex items-center text-xl p-[2vmin] text-center justify-center' >
          <p className='font-light text-white' >Сайт был сделан Матвеем Синицким по <a className='text-blue-400 underline' href='https://www.figma.com/community/file/1498092552807087574/inclusive-after-school-club' >референсу</a></p>
        </div>
    </>
  )
}

export default App
