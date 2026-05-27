import { useEffect, useState } from 'react'
import axios from 'axios'
import ReactPaginate from "react-paginate";

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)
  const [darkMode, setDarkMode] = useState(true)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=21`
    )

    setUserData(response.data)
    console.log(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])

  let printUserData = (
    <h3 className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
      Loading............
    </h3>
  )

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target='_blank' rel="noopener noreferrer">

            <div
              className={`h-40 w-44 overflow-hidden rounded-xl p-1
              ${darkMode ? "bg-zinc-900" : "bg-gray-200"}`}
            >
              <img
                className='h-full w-full object-cover rounded-xl'
                src={elem.download_url}
                alt=''
              />
            </div>

            <h1 className='font-semibold text-lg mt-2'>
              {elem.author}
            </h1>

          </a>
        </div>
      )
    })
  }

  const handlePageClick = (data) => {
    setIndex(data.selected + 1)
    setUserData([])
  }

  return (

    <div
      className={`h-screen w-full overflow-auto duration-300
      ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}
    >

      <div className='flex justify-end p-5'>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-5 py-2 rounded-lg font-semibold border
          ${darkMode
              ? "bg-white text-black"
              : "bg-black text-white"
            }`}
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

      </div>

      <h1 className='flex items-center justify-center text-4xl font-semibold font-serif'>
        Discover Amazing Views
      </h1>

      <div className='flex flex-wrap gap-4 pl-20 pt-10 pb-5'>
        {printUserData}
      </div>

      <div className="flex justify-center pb-10 mt-3">

        <ReactPaginate
          breakLabel="..."
          nextLabel="Next >"
          previousLabel="< Prev"

          pageCount={30}

          onPageChange={handlePageClick}

          pageRangeDisplayed={3}
          marginPagesDisplayed={2}

          containerClassName="flex gap-3 items-center"

          pageClassName={`border px-4 py-2 rounded-lg cursor-pointer
          ${darkMode ? "border-gray-500" : "border-black"}`}

          activeClassName="bg-amber-300 text-black"

          previousClassName={`border px-4 py-2 rounded-lg cursor-pointer
          ${darkMode ? "border-gray-500" : "border-black"}`}

          nextClassName={`border px-4 py-2 rounded-lg cursor-pointer
          ${darkMode ? "border-gray-500" : "border-black"}`}

          breakClassName="font-bold"
          disabledClassName="opacity-50"
        />

      </div>

    </div>
  )
}

export default App