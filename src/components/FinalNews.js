import React, { Component } from 'react'
import NewsItem from './NewsItem'
import Spinner from './spinner';
// import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";


export class FinalNews extends Component {
    static defaultProps = {
        country : 'us',
    }
    constructor(props){
        super(props);
        console.log("i am constructor");
        this.state = {
            articles : [],
            loading:false,
            page:1,
            totalResults:0
        }
        document.title = `${this.capitalizeFirstLetter(this.props.category)} - NewsMonkey`;
    }

    capitalizeFirstLetter(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

    async UpdateNews(){
        this.props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${this.state.page}&pageSize=${this.props.pageSize}`;
        this.setState({loading:true})
        let data = await fetch(url);
        this.props.setProgress(30);
        let parsedData = await data.json();
        console.log(parsedData);
        this.props.setProgress(50);
        this.setState({
            articles:parsedData.articles || [],
            totalResults : parsedData.totalResults || 0,
            loading:false
        })
        this.props.setProgress(100);
    }
    
    async componentDidMount(){
        this.UpdateNews();
    }

    fetchMoreData = async () => {
        const nextPage = this.state.page + 1;
        const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${nextPage}&pageSize=${this.props.pageSize}`;
        let data = await fetch(url);
        let parsedData = await data.json();
        console.log(parsedData);
        const newArticles = parsedData.articles || [];
        this.setState({
            // articles:this.state.articles.concat(parsedData.articles),
            articles:this.state.articles.concat(newArticles),
            // totalResults : parsedData.totalResults ,
            totalResults : newArticles.length === 0 ? this.state.articles.length : (parsedData.totalResults || this.state.totalResults),
            page: nextPage,
        })
  };


  render() {
    return (
      <div className='container my-3'>
        <h2 className='text-center'>NewsMonkey - Top {this.capitalizeFirstLetter(this.props.category)} News</h2>
       { this.state.loading && <Spinner/>}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this.state.totalResults}
          loader={<Spinner/>}
        >
        <div className="container">     
        <div className="row">
            {this.state.articles.map((element)=>{
            return (
            <div className="col-md-4" key={element.url}>
                <NewsItem title={element.title?element.title.slice(0,40):""} imageUrl={element.urlToImage} description={element.description?element.description.slice(0,88):""} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source} />
            </div>
            )
        })}
        </div>
        </div>
        </InfiniteScroll>
      </div>
    )
  }
}

export default FinalNews