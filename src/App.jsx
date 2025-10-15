
import { useEffect, useState} from 'react'
import './App.css'

function App() {

  const [input , setInput] = useState("")
  const [data , setData] = useState([])
  const [selectedUser, setSelectedUser] = useState({})

  useEffect(() => {

    if(!input){
      return
    }

    const timeout = setTimeout (() => {
    fetch(`https://api.github.com/search/users?q=${input}&per_page=100&sort="joined"&order="asc"`)
    .then(res => res.json())
    .then(data => setData(data))
    }, 500)

    return () => clearTimeout(timeout)
    
  } , [input])

  console.log(data)

  const handleClick = () => {
        fetch(`https://api.github.com/users/${username}`)
        .then(res => res.json())
        .then(data => console.log(data))
  }
  return (
    <>
    <div className='grid grid-cols-3 text-white bg-slate-800 min-h-screen'>
      <div className={`${selectedUser?.login ? "col-span-3" : "col-span-4"} p-10 h-screen overflow-y-auto overflow-x-hidden`}>


           <div className='flex felx-col justify-center'>
            <input onChange={(e) => setInput(e.target.value)}className='border p-2 bg-slate-700 border-white rounded-lg focus:outline-0 w-[60%] mx-auto' type="text"/>

           <div className='mt-10'>
            
           </div>

           <div>
            {
              data?.length == 0 ? <p className='text-center col-span-3'>No Data Found Please Search Your Profile</p> :
              data?.map(item =>
                <div className='flex w-[300px] bg-slate-700 gap-5'>
              <img className='w-18' src={item?.avatar_url} alt=""/>
              <div className='p-2'>
                <h2 className='text-xl font-semibold'>{item?.login}</h2>
                <button onClick={() => handleClick(item?.login)} className='px-6 text-xs py-2 bg-blue-500 text-white mt-3 rounded-sm'>View Profile</button>                
              </div>
            </div>)
              
            }
           </div>
           </div>
      </div>
      {
        selectedUser?.login && <div className='col-span-1 flex flex-col bg-slate-700 h-screen'>
              <img className='w-[250px] rounded-full mx-auto my-5 border border-blue-500 p-1' src={selectedUser?.avatar_url} alt=""/>

              <h2 className='text-2xl font-semibold text-center'>{selectedUser?.login}</h2>

              <p className='text-center my-2'>{selectedUser?.bio}</p>

              <div className="flex justify-center gap-5">
              <p className='p-2 px-4 bg-white/10 rounded-full mt-2'>Followers : {selectedUser?.followers}</p>
              <p className='p-2 px-4 bg-white/10 rounded-full mt-2'>Following : {selectedUser?.following}</p>
              </div>

              <p className='p-2 px-4 bg-white/10 mx-auto rounded-full mt-2'>Repository : {selectedUser?.public_repos}</p>

              <a target='_blank' href={selectedUser?.html_url} className='bg-blue-600 px-6 mt-auto -text-center block py-2'>
                Visit Github Profile
              </a>
      </div>
      }
    </div>
    </>
  )
}

export default App
