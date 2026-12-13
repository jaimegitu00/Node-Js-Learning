import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path='/' element={
                    <div className='homepage'>
                        <h1 className='hero-section'>Welcome To Post Application</h1>
                        <a href="/create-post">Create Post</a>
                    </div>
                } ></Route>
                <Route path='/create-post' element={<CreatePost />}></Route>
                <Route path='/feed' element={<Feed />}></Route>
            </Routes>
        </Router>
    )
}

export default App