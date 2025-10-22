import React from "react";
import { Card } from "../ui/card";
import ResultSummaryTable from "./ResultSummaryTable";

function ResultSummary() {
  return (
    <Card className="p-8 bg-gradient-card shadow-medium">
      <div className="flex flex-col md:flex-row gap-6 ">
        {/* Left Stats Card - Natural height, doesn't grow with tables */}
        {/* <div className="flex-none w-full md:w-80 border p-6 bg-slate-50 rounded-sm text-center">
          <h5 className="text-2xl font-normal mb-2">Total Mark Obtained</h5>
          <h1 className="font-medium text-3xl mb-2 text-primary">22/234</h1>
          <p>
            You would get <span className="font-medium text-xl">55% </span>tile
            - <span className="font-medium text-xl">60%</span>tile
          </p>

          <button className="border px-8 py-2 rounded-lg mt-4  bg-primary/10 text-primary"> Join Whatsapp Group</button>
        </div> */}

        {/* Right Content Area - Can grow taller with more tables */}
        <div className="flex-1 w-full ">
          <div className="border rounded-lg bg-white shadow-sm overflow-x-auto">
            <div className="p-4 border-b bg-primary/10  flex items-center gap-2">
              <h2 className="text-xl font-semibold text-primary">
                How to check CAT 2025 score?
              </h2>
            </div>

            <div className="p-4">
              <h1 className="mb-1">
                <span className=" text-primary text-lg font-semibold mr-2">1.</span> Login to CAT 2025 official website
                https://iimcat.ac.in
              </h1>
              <h1 className="mb-1">
                <span  className=" text-primary text-lg font-semibold mr-2">2.</span> Click on "Candidate Response" and copy the response sheet link
              </h1>
              <h1 className="mb-4">
                <span  className=" text-primary text-lg font-semibold mr-2">3.</span>Paste the link in the textbox above and click on Submit
              </h1>
              <div className="flex items-center justify-between gap-2">
                <input type="text" placeholder="Entre Response Sheet URL" className="border rounded-lg px-4 py-1 flex-1 "/>
                <button className="border bg-primary text-white px-4 py-1 rounded-lg">GET Your Score</button>
              </div>
            </div>
          </div>
        </div>
      </div>





      <div className="flex flex-col md:flex-row items-start justify-between gap-8 mt-8">



        <div className="flex-none w-full md:w-80 border p-6 bg-slate-50 rounded-sm text-center">
          <h5 className="text-2xl font-normal mb-2">Total Mark Obtained</h5>
          <h1 className="font-medium text-3xl mb-2 text-primary">22/234</h1>
          <p>
            You would get <span className="font-medium text-xl">55% </span>tile
            - <span className="font-medium text-xl">60%</span>tile
          </p>

          <button className="border px-8 py-2 rounded-lg mt-4  bg-primary/10 text-primary"> Join Whatsapp Group</button>
        </div>

      

      <div className="flex-1 w-full ">
        <div className="border rounded-lg bg-white shadow-sm overflow-x-auto">
          <div className="p-4 border-b bg-gray-50 flex items-center gap-2">
            <h2 className="text-xl font-semibold text-primary">
              Result details
            </h2>
          </div>

          <div className="text-sm">
            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3 ">
                Participant ID:-
              </span>
              <span className="text-gray-800 border p-3 flex-1">23052551</span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">
                Participant Name:-
              </span>
              <span className="text-gray-800 border p-3 flex-1">
                YADAV TANYA JIVRAJ
              </span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">
                Test Center Name:-
              </span>
              <span className="text-gray-800 border p-3 flex-1">
                Eklavya Academy Udaipur
              </span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">
                Test Date:-
              </span>
              <span className="text-gray-800 border p-3 flex-1">
                26/11/2023
              </span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">
                Test Time:-
              </span>
              <span className="text-gray-800 border p-3 flex-1">
                8:30 AM - 10:30 AM
              </span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">Shift:-</span>
              <span className="text-gray-800 border p-3 flex-1">1</span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">Subject:-</span>
              <span className="text-gray-800 border p-3 flex-1">CAT 2023</span>
            </div>

            <div className="flex items-center justify-start border-b ">
              <span className=" w-48 font-semibold border p-3">
                Exam Sheet URL:-
              </span>
              <span className="text-gray-800 border p-3 flex-1">Open</span>
            </div>
          </div>
        </div>
      </div>

      </div>


      {/* second table */}

        <div className="overflow-x-auto border rounded-lg shadow-sm mt-8 mb-8">
  <table className="min-w-full border-collapse text-sm">
    <thead className=" bg-primary/10 text-gray-700">
      <tr>
        <th className="p-3 text-left font-semibold border-b ">Section</th>
        <th className="p-3 text-left font-semibold border-b">Total Questions</th>
        <th className="p-3 text-left font-semibold border-b">Attempted Questions</th>
        <th className="p-3 text-left font-semibold border-b">Correct Answers</th>
        <th className="p-3 text-left font-semibold border-b">Wrong Answers</th>
          <th className="p-3 text-left font-semibold border-b">Obtained Marks</th>
      </tr>
    </thead>

    <tbody>
      <tr className="border-b hover:bg-gray-50">
        <td className="p-3 text-left font-semibold">VARC</td>
        <td className="p-3 text-left">12</td>
        <td className="p-3 text-left">25</td>
        <td className="p-3 text-left">14</td>

        <td className="p-3 text-left">18</td>
        <td className="p-3 text-green-600 font-medium text-left">12</td>
      </tr>

        <tr className="border-b hover:bg-gray-50">
        <td className="p-3 text-left  font-semibold">DILR</td>
        <td className="p-3 text-left">12</td>
        <td className="p-3 text-left">25</td>
        <td className="p-3 text-left">14</td>

        <td className="p-3 text-left">18</td>
        <td className="p-3 text-green-600 font-medium text-left">12</td>
      </tr>


    
    </tbody>
  </table>
</div>


<ResultSummaryTable/>


     
    </Card>
  );
}

export default ResultSummary;
