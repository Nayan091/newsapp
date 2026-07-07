import './App.css';
import NavBar from './components/NavBar';
// import News from './components/News';
import FinalNews from './components/FinalNews'
import { BrowserRouter, Routes, Route } from "react-router-dom";


import React, { Component } from 'react'

export default class App extends Component {
  pageSize=5;
  render() {
    return (
      <BrowserRouter>

      <NavBar/>
        {/* <News/> */}
        
        <Routes>
        <Route exact path="/" element={<FinalNews key="home" pageSize={this.pageSize} category="general"/>} />
        <Route exact path="/business" element={<FinalNews key="business" pageSize={this.pageSize} category="business"/>}/>
        <Route exact path="/entertainment" element={<FinalNews key="entertainment" pageSize={this.pageSize} category="entertainment"/>}/>
        <Route exact path="/general" element={<FinalNews key="general" pageSize={this.pageSize} category="general"/>}/>
        <Route exact path="/health" element={<FinalNews key="health" pageSize={this.pageSize} category="health"/>}/>
        <Route exact path="/science" element={<FinalNews key="science" pageSize={this.pageSize} category="science"/>}/>
        <Route exact path="/sports" element={<FinalNews key="sports" pageSize={this.pageSize} category="sports"/>}/>
        <Route exact path="/technology" element={<FinalNews key="technology" pageSize={this.pageSize} category="technology"/>}/>
      </Routes>

      </BrowserRouter>
    )
  }
}


// npm install react-router-dom