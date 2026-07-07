import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './spinner';
// import PropTypes from 'prop-types'


export class FinalNews extends Component {
    static defaultProps = {
        country : 'us'
    }
    constructor(props){
        super(props);
        console.log("i am constructor");
        this.state = {
            articles : [],
            loading:false,
            page:1,
        }
        document.title = `${this.capitalizeFirstLetter(this.props.category)} - NewsMonkey`;
    }

    capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

    async UpdateNews(){
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=3de9d6e5a20941ceb0e9b84cee0afe93&page=${this.state.page}&pageSize=${this.props.pageSize}`;
        this.setState({loading:true})
        let data = await fetch(url);
        let parsedData = await data.json();
        // console.log(parsedData);
        this.setState({articles:parsedData.articles,totalResults : parsedData.totalResults,loading:false})
    }
    
    async componentDidMount(){
        this.UpdateNews();
    }
    
    handlePrevClick = async () => {
        console.log("pervious clicked")
        this.setState({page: this.state.page - 1})
        this.UpdateNews()
    }
    handleNextClick = async () => {
        console.log("next clicked")
        this.setState({page : this.state.page + 1})
        this.UpdateNews()
    }

  render() {
    return (
      <div className='container my-3'>
        <h2 className='text-center'>NewsMonkey - Top {this.capitalizeFirstLetter(this.props.category)} News</h2>
       { this.state.loading && <Spinner/>}
        <div className="row">
        {!this.state.loading  && this.state.articles.map((element)=>{
            return (
            <div className="col-md-4" key={element.url}>
                <NewsItem title={element.title?element.title.slice(0,40):""} imageUrl={!element.urlToImage?".image-2026-07-04T221743.961.webp":element.urlToImage} description={element.description?element.description.slice(0,88):""} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source} />
            </div>

            )
        })}
        </div>
        <div className="container d-flex justify-content-between">
            <button disabled={this.state.page<=1} type="button" className="btn btn-primary" onClick={this.handlePrevClick}>&larr; Previous</button>
            <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pageSize)} type="button" className="btn btn-primary" onClick={this.handleNextClick}>Next &rarr;</button>
        </div>
      </div>
    )
  }
}

export default FinalNews
