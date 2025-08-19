import React from "react";
import pan from "../assets/panner.png";

function Panner() {
  return (
    <div className="w-[350px] h-[500px] bg-gray-950 flex justify-center ">
      {/* Gray box */}
      <div className=" relative bg-gray-600 w-[200px] h-[250px] md:w-[300px]  md:h-[400px] rounded-xl shadow-lg flex flex-col items-center p-4">
        
        {/* Chicken image (top) */}

        <img 
          src={pan}
          alt="Panner"
          className=" relative w-[200px] h-[150px] md:w-[400px] md:h-[400px]  rounded-lg"
          
        />
<svg
  xmlns="http://www.w3.org/2000/svg"
  viewBox="0 0 24 24"
  className="w-8 h-4 md:w-[30px] md:h-7 rounded-full absolute top-4 right-4 cursor-pointer text-white"
  fill="none"
  stroke="currentColor"
  strokeWidth={2}
>
  <path d="M12 21C12 21 5 14.5 5 9.5C5 6.5 7.5 4 10.5 4C12 4 12 5.5 12 5.5C12 5.5 12 4 13.5 4C16.5 4 19 6.5 19 9.5C19 14.5 12 21 12 21Z" />
</svg>



        {/* Text + icon (below image) */}
        <div className="w-full text-left md:mt-4">
          <h1 className="text-white  text-lg md:text-xl font-semibold">Panner Pizza</h1>
          {/* Star icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 512"
            className="h-4 w-4 md:w-6 md:h-6 text-yellow-400 inline-block mb-1  md:mt-2"
            fill="currentColor"
          >
            <path d="M320 32c9 0 17 5 21 13l74 145 160 23c9 1 16 8 19 17 3 9 1 19-6 26l-116 113 
            27 159c2 9-2 18-9 23s-17 6-25 2l-143-75-143 75c-8 4-18 3-25-2s-11-14-9-23l27-159-116-113c-7-7-9-17-6-26 
            3-9 10-16 19-17l160-23 74-145c4-8 12-13 21-13z"/>
          </svg>
           <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 512"
            className="h-4 w-4 md:w-6 md:h-6 text-yellow-400 inline-block mb-1 md:mt-2"
            fill="currentColor"
          >
            <path d="M320 32c9 0 17 5 21 13l74 145 160 23c9 1 16 8 19 17 3 9 1 19-6 26l-116 113 
            27 159c2 9-2 18-9 23s-17 6-25 2l-143-75-143 75c-8 4-18 3-25-2s-11-14-9-23l27-159-116-113c-7-7-9-17-6-26 
            3-9 10-16 19-17l160-23 74-145c4-8 12-13 21-13z"/>
          </svg>
           <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 512"
            className="h-4 w-4 md:w-6 md:h-6 text-yellow-400 inline-block mb-1  md:mt-2"
            fill="currentColor"
          >
            <path d="M320 32c9 0 17 5 21 13l74 145 160 23c9 1 16 8 19 17 3 9 1 19-6 26l-116 113 
            27 159c2 9-2 18-9 23s-17 6-25 2l-143-75-143 75c-8 4-18 3-25-2s-11-14-9-23l27-159-116-113c-7-7-9-17-6-26 
            3-9 10-16 19-17l160-23 74-145c4-8 12-13 21-13z"/>
          </svg>
           <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 512"
            className=" h-4 w-4 md:w-6 md:h-6 text-yellow-400 inline-block mb-1  md:mt-2"
            fill="currentColor"
          >
            <path d="M320 32c9 0 17 5 21 13l74 145 160 23c9 1 16 8 19 17 3 9 1 19-6 26l-116 113 
            27 159c2 9-2 18-9 23s-17 6-25 2l-143-75-143 75c-8 4-18 3-25-2s-11-14-9-23l27-159-116-113c-7-7-9-17-6-26 
            3-9 10-16 19-17l160-23 74-145c4-8 12-13 21-13z"/>
          </svg>

            <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 512"
            className=" h-4 w-4 md:w-6 md:h-6 text-yellow-400 inline-block mb-1  md:mt-2"
            fill="currentColor"
          >
            <path d="M320 32c9 0 17 5 21 13l74 145 160 23c9 1 16 8 19 17 3 9 1 19-6 26l-116 113 
            27 159c2 9-2 18-9 23s-17 6-25 2l-143-75-143 75c-8 4-18 3-25-2s-11-14-9-23l27-159-116-113c-7-7-9-17-6-26 
            3-9 10-16 19-17l160-23 74-145c4-8 12-13 21-13z"/>
          </svg>
          
          
           <div className="text-white md:mt-2  md:text-xl ">
          <h1>$170.90</h1>
        </div>

        </div>
      </div>
    </div>
  );
}

export default Panner;
