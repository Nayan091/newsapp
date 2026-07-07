import './App.css';
import NavBar from './components/NavBar';
// import News from './components/News';
import FinalNews from './components/FinalNews'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoadingBar from "react-top-loading-bar";


import React, { Component } from 'react'

export default class App extends Component {
  pageSize=5;
  apiKey = process.env.REACT_APP_NEWS_API;

  state = {
    progress : 0,
  }

  setProgress = (progress) => {
    this.setState({progress:progress})
  }

  render() {
    return (
      <BrowserRouter>
       <NavBar/>
      <LoadingBar
       color="red"
       progress={this.state.progress}
       />

        {/* <News/> */}
        <Routes>
        <Route exact path="/" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="home" pageSize={this.pageSize} category="general"/>} />
        <Route exact path="/business" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="business" pageSize={this.pageSize} category="business"/>}/>
        <Route exact path="/entertainment" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="entertainment" pageSize={this.pageSize} category="entertainment"/>}/>
        <Route exact path="/general" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="general" pageSize={this.pageSize} category="general"/>}/>
        <Route exact path="/health" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="health" pageSize={this.pageSize} category="health"/>}/>
        <Route exact path="/science" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="science" pageSize={this.pageSize} category="science"/>}/>
        <Route exact path="/sports" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="sports" pageSize={this.pageSize} category="sports"/>}/>
        <Route exact path="/technology" element={<FinalNews setProgress={this.setProgress} apiKey={this.apiKey} key="technology" pageSize={this.pageSize} category="technology"/>}/>
      </Routes>

      </BrowserRouter>
    )
  }
}


// npm install react-router-dom