import React from "react";

export default function About() {
  return (
    <div className="py-16 bg-white">
      <div className="container m-auto px-6 text-gray-600 md:px-12 xl:px-6">
        <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
          <div className="md:5/12 lg:w-5/12">
            <img src="FatYou.jpeg" alt="image" />
          </div>
          <div className="md:7/12 lg:w-6/12">
            <h2 className="text-2xl text-gray-900 font-bold md:text-4xl">
              Thats Me Too (2 years ago)
            </h2>
            <p className="mt-6 text-gray-600">
              This Is me about 2 years ago and this was possible with the help
              of my Hostel Food. Where I stayed for 1 year? No just 2 Damn
              Months.
            </p>
            <p className="mt-4 text-gray-600">
              SDR World School's Annam Pappu made it possible. The best food I
              have ever had (I Did not even exist to consume other food).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
