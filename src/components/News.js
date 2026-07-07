import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
    articles = [
    {
    "source": {
    "id": "the-washington-post",
    "name": "The Washington Post"
    },
    "author": "Thomas Floyd, Rick Maese",
    "title": "Trump urged FIFA to review Balogun’s suspension before star was cleared for World Cup - The Washington Post",
    "description": "The decision by the global soccer governing body on the eve of the United States’ round-of-16 match against Belgium caused an immediate stir.",
    "url": "https://www.washingtonpost.com/sports/2026/07/05/us-top-scorer-folarin-balogun-allowed-play-world-cup-showdown-against-belgium/",
    "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://cloudfront-us-east-1.images.arcpublishing.com/wapo/XVSBYRGWPGZHCF5KC3CMGJIWNE.JPG&w=1440",
    "publishedAt": "2026-07-06T04:35:13Z",
    "content": "SEATTLE Folarin Balogun, the U.S. mens soccer teams leading scorer at this World Cup, will be available for Mondays much-anticipated showdown against Belgium after FIFA said Sunday that it had suspen… [+30 chars]"
    },
    {
    "source": {
    "id": "the-washington-post",
    "name": "The Washington Post"
    },
    "author": "Jeremy Roebuck, Cat Zakrzewski, Olivia George",
    "title": "Trump says he overruled plan to cancel Mall celebration amid weather evacuations - The Washington Post",
    "description": "The chaotic scramble to seek shelter at the “Salute to America” event on July Fourth raised questions about whether officials had adequately prepared for severe heat and threatening storms.",
    "url": "https://www.washingtonpost.com/nation/2026/07/05/trump-says-he-overruled-plan-cancel-america-250th-celebration-amid-evacuations/",
    "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/CB25T7DYUEI7DMMU7BZN2TWFVI_size-normalized.jpg&w=1440",
    "publishedAt": "2026-07-06T04:15:15Z",
    "content": "President Donald Trump said Sunday he personally overruled a recommendation to cancel the July Fourth Salute to America event on the National Mall after approaching storms forced a chaotic evacuation… [+103 chars]"
    },
    {
    "source": {
    "id": "the-washington-post",
    "name": "The Washington Post"
    },
    "author": "Erin Cox, Dan Merica",
    "title": "Mallory McMorrow drops out of Democratic primary for Michigan Senate seat - The Washington Post",
    "description": "McMorrow's exit narrowed the field to a contest between Rep. Haley Stevens, the establishment candidate, and Abdul El-Sayed, who is popular on the party's left wing.",
    "url": "https://www.washingtonpost.com/politics/2026/07/05/mallory-mcmorrow-drops-out-democratic-primary-michigan-senate-seat/",
    "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://cloudfront-us-east-1.images.arcpublishing.com/wapo/AJB5IOJ3ORAZBSMMCKHK7M2TTE.jpg&w=1440",
    "publishedAt": "2026-07-06T02:26:29Z",
    "content": "State Sen. Mallory McMorrow dropped out of the Democratic Senate primary contest in Michigan on Sunday, narrowing the field in a race critical to determining control of the Senate in the fall.\r\nThe e… [+313 chars]"
    },
    {
    "source": {
    "id": "associated-press",
    "name": "Associated Press"
    },
    "author": null,
    "title": "Russian missile and drone attack on Ukraine’s capital kills at least 3 - AP News",
    "description": "Russia has launched waves of missiles and drones targeting Ukraine's capital, killing at least seven people. The attack began overnight and was still underway Monday morning. It caused a residential building in Kyiv's Podilskyi district to partially collapse.…",
    "url": "https://apnews.com/article/russia-ukraine-war-july-6-2026-0280e3d86022720fd5fa0236122ad90e",
    "urlToImage": "https://dims.apnews.com/dims4/default/d8a889d/2147483647/strip/true/crop/5394x3594+0+1/resize/980x653!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F6e%2F21%2F83d5cdb77de0f81202b686f111b4%2Fcb99f78703484f84a92d8a7405d376f0",
    "publishedAt": "2026-07-06T02:07:48Z",
    "content": "KYIV, Ukraine (AP) Russia launched waves of missiles and drones targeting Kyiv overnight into Monday that killed at least seven people, authorities said, hours after Ukraines president warned that an… [+1144 chars]"
    },]
    constructor(){
        super();
        console.log("i am constructor");
        this.state = {
            articles : this.articles,
            loading:false
        }
    }
  render() {
    return (
      <div className='container my-3'>
        <h2>NewsMonkey - Top Headlines</h2>
        <div className="row">
        {this.state.articles.map((element)=>{
            return (
            <div className="col-md-4" key={element.url}>
                <NewsItem title={element.title.slice(0,40)} imageUrl={element.urlToImage} description={element.description.slice(0,88)} newsUrl={element.url}/>
            </div>
            )
        })}
        </div>
      </div>
    )
  }
}

export default News
