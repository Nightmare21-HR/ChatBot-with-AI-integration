import React, { useContext, useState, useEffect } from 'react'
import { UserContext } from '../context/user.context'
import axios from "../config/axios"
import { useNavigate } from 'react-router-dom'

const Home = () => {

    const { user } = useContext(UserContext)
    const [ isModalOpen, setIsModalOpen ] = useState(false)
    const [ projectName, setProjectName ] = useState(null)
    const [ project, setProject ] = useState([])

    const navigate = useNavigate()

    function createProject(e) {
        e.preventDefault()
        console.log({ projectName })

        axios.post('/projects/create', {
            name: projectName,
        })
            .then((res) => {
                console.log(res)
                setIsModalOpen(false)
            })
            .catch((error) => {
                console.log(error)
            })
    }

    useEffect(() => {
        axios.get('/projects/all').then((res) => {
            setProject(res.data.projects)

        }).catch(err => {
            console.log(err)
        })

    }, [])

    return (
        <main className="min-h-screen bg-[#141414] text-white p-8">
  <div className="projects flex flex-wrap gap-6">
    <button onClick={() => setIsModalOpen(true)} className="bg-[#e50914] hover:bg-red-700 text-white py-3 px-6 rounded-lg shadow">
      + New Project
    </button>

    {project.map((p) => (
      <div key={p._id} onClick={() => navigate(`/project`, { state: { project: p } })}
        className="bg-[#1f1f1f] hover:bg-[#2c2c2c] p-4 rounded-lg w-60 shadow cursor-pointer">
        <h2 className="font-bold text-lg mb-2">{p.name}</h2>
        <p className="text-sm text-gray-400">👥 Collaborators: {p.users.length}</p>
      </div>
    ))}
  </div>



{isModalOpen && (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70">
      <div className="bg-[#1f1f1f] p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-white text-xl mb-4">Create New Project</h2>
        <form onSubmit={createProject}>
          <input className="w-full p-3 mb-4 rounded bg-gray-700 text-white" placeholder="Project name" value={projectName} onChange={(e) => setProjectName(e.target.value)} />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-gray-500 text-white rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-[#e50914] text-white rounded">Create</button>
          </div>
        </form>
      </div>
    </div>
  )}
  


        </main>
    )
}

export default Home