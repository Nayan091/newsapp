import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from './spinner';
// import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";


const FinalNews = (props) => {
    const country = 'us'; 
    const[articles,setArticles] = useState([])
    const[loading,setLoading] = useState(true)
    const[page,Setpage] = useState(1)
    const[totalResults,setTotalResults] = useState(0)
    const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
    document.title = `${capitalizeFirstLetter(props.category)} - NewsMonkey`;


    const UpdateNews = async () => {
        props.setProgress(10);
        const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${props.category}&apiKey=${props.apiKey}&page=${page}&pageSize=${props.pageSize}`;
        console.log(url);
        setLoading(true)
        let data = await fetch(url);
        props.setProgress(30);
        let parsedData = await data.json();
        console.log(parsedData);
        props.setProgress(50);
        setArticles(parsedData.articles)
        // setArticles(parsedData.articles|| [])
        // setTotalResults(parsedData.totalResults || 0)
        setTotalResults(parsedData.totalResults)
        setLoading(false);
        props.setProgress(100);
    }

    useEffect(()=>{
        UpdateNews();
    
        // eslint-disable-next-line
    },[])
    
    const fetchMoreData = async () => {
        const nextPage = page +1;
        const url = `https://newsapi.org/v2/top-headlines?country=${country}&category=${props.category}&apiKey=${props.apiKey}&page=${nextPage}&pageSize=${props.pageSize}`;
        console.log(url);
        Setpage(nextPage)
        let data = await fetch(url);
        let parsedData = await data.json();
        console.log(parsedData);
        const newArticles = parsedData.articles || [];
        setArticles(articles.concat(newArticles))
        // **************************************
        setTotalResults(newArticles.length === 0 ? articles.length : (parsedData.totalResults || totalResults))
    };

    return (
      <div className='container my-3'>
        <h2 className='text-center' style={{ marginTop: "70px" }}>NewsMonkey - Top {capitalizeFirstLetter(props.category)} News</h2>
       { loading && <Spinner/>}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner/>}
          >
        <div className="container">     
        <div className="row">
            {articles.map((element)=>{
                return (
            <div className="col-md-4" key={element.url}>
                <NewsItem title={element.title?element.title.slice(0,40):""} imageUrl={element.urlToImage} description={element.description?element.description.slice(0,88):""} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
            </div>
            )
        })}
        </div>
        </div>
        </InfiniteScroll>
      </div>
    )
  }
export default FinalNews