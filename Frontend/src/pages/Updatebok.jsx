import React,{ useState,useEffect } from 'react'
import axios from 'axios'
import { useParams,useNavigate } from 'react-router-dom'



const Updatebok = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [Data, setData] = useState({
      url: "",
      title: "",
      author: "",
      price: "",
      desc: "",
      language: ""
  
  
    })
    const change = (event) => {
      const { name, value } = event.target
      setData({ ...Data, [name]: value })
  
    }
    const headers = {
      id: localStorage.getItem("id"),
      authorization: `Bearer ${localStorage.getItem("token")}`,
      bookid:id
  
    }
    useEffect(() => {
    const fetch = async () => {
      const response = await axios.get(`http://localhost:1000/api/v2/bookstore/get-book-by-id/${id}`);
      

      setData(response.data.data);

    }; fetch()

  }, [])
    const submit = async () => {
      try {
        if (Data.url === "" || Data.title === "" || Data.author === "" || Data.price === "" || Data.desc === "" || Data.language === "") {
          alert("All field are required")
        }
        else {
          const respond = await axios.put("http://localhost:1000/api/v2/bookstore/updatebook", Data, {
            headers
          })
  
          alert(respond.data.message)
          setData({
            url: "",
            title: "",
            author: "",
            price: "",
            desc: "",
            language: ""
  
  
          })
  
        }
      }
  
      catch (error) {
        alert(error.respond.data.message)
        navigate(`/view-book-details/${id}`)
  
      }
    }
    
  return (
     <div className='bg-zinc-900 h-[100%] p-0 md:p-4'>
      <h1 className='text-3xl md:text-5xl font-semibold text-zinc-500 mb-8'>
        Update book
      </h1>
      <div className='p-4 bg-zinc-800 rounded'>
        <div>
          <label className="text-zinc-400">Image URL</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Enter image URL"
            name="url"
            required
            value={Data.url}
            onChange={change}
          />
        </div>

        <div>
          <label className="text-zinc-400">Title</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Enter title"
            name="title"
            required
            value={Data.title}
            onChange={change}
          />
        </div>

        <div>
          <label className="text-zinc-400">Author</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Enter author name"
            name="author"
            required
            value={Data.author}
            onChange={change}
          />
        </div>

        <div>
          <label className="text-zinc-400">Price</label>
          <input
            type="number"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Enter price"
            name="price"
            required
            value={Data.price}
            onChange={change}
          />
        </div>

        <div>
          <label className="text-zinc-400">Description</label>
          <textarea
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Enter description"
            name="desc"
            required
            value={Data.desc}
            onChange={change}
          />
        </div>

        <div>
          <label className="text-zinc-400">Language</label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Enter language"
            name="language"
            required
            value={Data.language}
            onChange={change}
          />
        </div>




      </div>
      <button className='p-2 bg-blue-500 mt-2 rounded mx-3' onClick={submit}>Update Book</button>
    </div>

  )
}

export default Updatebok