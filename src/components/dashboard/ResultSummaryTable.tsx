import React from 'react'

function ResultSummaryTable() {
  return (
    <div>

        <h1 className='mt-10 mb-5 text-2xl font-semibold text-primary text-center'>CAT-based Cut-offs</h1>
        <div className="overflow-x-auto mt-4 " style={{
    scrollbarWidth: "thin",         
    scrollbarColor: "#cbd5e1 #f1f5f9" 
  }}>
  <div className="flex space-x-3 min-w-max p-2">
    <button className="px-4 py-2 bg-primary text-white rounded-lg whitespace-nowrap">
   97 to 99% tile
    </button>
    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
        95 to 97% tile
    </button>
    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
       90 to 95% tile
    </button>
    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
    80 to 90% tile
    </button>
    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
  70 to 80% tile
    </button>
    <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
       60 to 70% tile
    </button>
     <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
       50 to 60% tile
    </button>


     <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
      B-school with no sectional cut-off
    </button>

     <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg whitespace-nowrap">
    Profile Based B-School
    </button>
  </div>
</div>



<div className="overflow-x-auto border rounded-lg shadow-sm mt-4" style={{
    scrollbarWidth: "thin",         
    scrollbarColor: "#cbd5e1 #f1f5f9" 
  }}>
  <table className="min-w-max text-sm border-collapse border border-gray-200 w-full">
    <thead className="bg-gray-100 text-gray-700">
      <tr>
        <th className="p-3 text-left font-semibold border-b border-gray-200">College Name</th>
        <th className="p-3 text-left font-semibold border-b border-gray-200">Overall %tile</th>
        <th className="p-3 text-left font-semibold border-b border-gray-200">fees[2 years]</th>
        <th className="p-3 text-left font-semibold border-b border-gray-200">Highest Package</th>
        <th className="p-3 text-left font-semibold border-b border-gray-200">Average Package</th>
       
      </tr>
    </thead>

    <tbody className="bg-white">
      <tr className="border-b hover:bg-gray-50">
        <td className="p-3 min-w-[250px]">Indian Institute of Management Ahmedabad</td>
        <td className="p-3 min-w-[150px]">95+</td>
        <td className="p-3 min-w-[100px]">22.5 Lakhs</td>
        <td className="p-3 min-w-[100px]">81 LPA</td>
        <td className="p-3 min-w-[120px] text-green-600 font-medium">33 LPA</td>
        
      </tr>


       <tr className="border-b hover:bg-gray-50">
        <td className="p-3 min-w-[250px]">Indian Institute of Management Ahmedabad</td>
        <td className="p-3 min-w-[150px]">95+</td>
        <td className="p-3 min-w-[100px]">22.5 Lakhs</td>
        <td className="p-3 min-w-[100px]">81 LPA</td>
        <td className="p-3 min-w-[120px] text-green-600 font-medium">33 LPA</td>
        
      </tr>

       <tr className="border-b hover:bg-gray-50">
        <td className="p-3 min-w-[250px]">Indian Institute of Management Ahmedabad</td>
        <td className="p-3 min-w-[150px]">95+</td>
        <td className="p-3 min-w-[100px]">22.5 Lakhs</td>
        <td className="p-3 min-w-[100px]">81 LPA</td>
        <td className="p-3 min-w-[120px] text-green-600 font-medium">33 LPA</td>
        
      </tr>



    

    </tbody>
  </table>
</div>


    </div>

  )
}

export default ResultSummaryTable