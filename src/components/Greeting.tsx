import React from "react";

type GreetingProps = {
  name: string;
};

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-6 rounded-xl shadow-lg max-w-md mx-auto transform hover:scale-[1.02] transition-transform duration-300">
      <div className="flex items-center space-x-4">
        <div className="bg-white bg-opacity-20 p-3 rounded-full">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold">Salam Aleykoum !</h3>
          <p className="text-lg font-semibold bg-white bg-opacity-20 px-3 py-1 rounded-full mt-1 inline-block">
            {name}
          </p>
        </div>
      </div>
      <div className="mt-4 text-emerald-100 text-sm">
        Bienvenue dans l'appli de NDONG Mr STRATEGE
      </div>
    </div>
  );
};

export default Greeting;