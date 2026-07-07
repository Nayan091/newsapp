import React, { Component } from "react";
import placeholderImg from "./photowhenfail.webp";

export class NewsItem extends Component {
  state = { imgSrc: this.props.imageUrl || placeholderImg, triedFallback: false };

  handleError = () => {
  if (!this.state.triedFallback) {
    this.setState({ imgSrc: placeholderImg, triedFallback: true });
  }
  };
  
  render() {
    let { title, description, newsUrl, author, date } = this.props;
    return (
      <div className="my-3">
        <div className="card" style={{ width: "18rem" }}>
          <div style={{
            display:"flex",
            justifyContent:"flex-end",
            position:"absolute",
            right:"0"
          }}>
            <span className="badge rounded-pill bg-danger">{this.props.source.name}</span>
          </div>
          <img src={this.state.imgSrc} className="card-img-top" alt="..."  
          onError={this.handleError}
          />
          <div className="card-body">
            <h5 className="card-title">{  title}...</h5>
            <p className="card-text">{description}...</p>
            <p className="card-text">
              <small className="text-body-secondary">
                by {!author ? "Unknown" : author} on{" "}
                {new Date(date).toGMTString()}
              </small>
            </p>
            <a
              href={newsUrl}
              rel="noreferrer"
              target="_blank"
              className="btn btn-sm btn-dark"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default NewsItem;
