import './App.css';
import NavBar from './components/NavBar';
// import News from './components/News';
import FinalNews from './components/FinalNews'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";

import React, { useState } from 'react'

const App = () => {
  const pageSize=5;
  const apiKey = process.env.REACT_APP_NEWS_API;

  const[progress,setProgress] = useState(0);

    return (
      <BrowserRouter>
       <NavBar/>
      <LoadingBar
       color="red"
       progress={progress}
       />

        {/* <News/> */}
        <Routes>
        <Route exact path="/" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="home" pageSize={pageSize} category="general"/>} />
        <Route exact path="/business" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="business" pageSize={pageSize} category="business"/>}/>
        <Route exact path="/entertainment" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="entertainment" pageSize={pageSize} category="entertainment"/>}/>
        <Route exact path="/general" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="general" pageSize={pageSize} category="general"/>}/>
        <Route exact path="/health" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="health" pageSize={pageSize} category="health"/>}/>
        <Route exact path="/science" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="science" pageSize={pageSize} category="science"/>}/>
        <Route exact path="/sports" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="sports" pageSize={pageSize} category="sports"/>}/>
        <Route exact path="/technology" element={<FinalNews setProgress={setProgress} apiKey={apiKey} key="technology" pageSize={pageSize} category="technology"/>}/>
      </Routes>

      </BrowserRouter>
    )
  }


// npm install react-router-dom

export default App