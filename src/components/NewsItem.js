import React , {useState} from "react";
import placeholderImg from "./photowhenfail.webp";

const NewsItem = (props) => {
  let { title, description, newsUrl, author, date , imageUrl, source} = props;

  const [imgSrc, setImgSrc] = useState(imageUrl || placeholderImg);
  const [triedFallback, setTriedFallback] = useState(false);

  const handleError = () => {
  if (!triedFallback) {
      setImgSrc(placeholderImg);
      setTriedFallback(true);  
    }
  };
  
    return (
      <div className="my-3">
        <div className="card" style={{ width: "18rem" }}>
          <div style={{
            display:"flex",
            justifyContent:"flex-end",
            position:"absolute",
            right:"0"
          }}>
            <span className="badge rounded-pill bg-danger">{source.name}</span>
          </div>
          <img src={imgSrc} className="card-img-top" alt="..."  
          onError={handleError}
          />
          <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text">{description}...</p>
            <p className="card-text">
              <small className="text-body-secondary">
                by {!author ? "Unknown" : author} on {new Date(date).toGMTString()}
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

export default NewsItem;