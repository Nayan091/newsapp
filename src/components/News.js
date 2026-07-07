import React, { Component } from 'react'
import NewsItem from './NewsItem'

export class News extends Component {
//     articles = [
//     {
//     "source": {
//     "id": "the-washington-post",
//     "name": "The Washington Post"
//     },
//     "author": "Thomas Floyd, Rick Maese",
//     "title": "Trump urged FIFA to review Balogun’s suspension before star was cleared for World Cup - The Washington Post",
//     "description": "The decision by the global soccer governing body on the eve of the United States’ round-of-16 match against Belgium caused an immediate stir.",
//     "url": "https://www.washingtonpost.com/sports/2026/07/05/us-top-scorer-folarin-balogun-allowed-play-world-cup-showdown-against-belgium/",
//     "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://cloudfront-us-east-1.images.arcpublishing.com/wapo/XVSBYRGWPGZHCF5KC3CMGJIWNE.JPG&w=1440",
//     "publishedAt": "2026-07-06T04:35:13Z",
//     "content": "SEATTLE Folarin Balogun, the U.S. mens soccer teams leading scorer at this World Cup, will be available for Mondays much-anticipated showdown against Belgium after FIFA said Sunday that it had suspen… [+30 chars]"
//     },
//     {
//     "source": {
//     "id": "the-washington-post",
//     "name": "The Washington Post"
//     },
//     "author": "Jeremy Roebuck, Cat Zakrzewski, Olivia George",
//     "title": "Trump says he overruled plan to cancel Mall celebration amid weather evacuations - The Washington Post",
//     "description": "The chaotic scramble to seek shelter at the “Salute to America” event on July Fourth raised questions about whether officials had adequately prepared for severe heat and threatening storms.",
//     "url": "https://www.washingtonpost.com/nation/2026/07/05/trump-says-he-overruled-plan-cancel-america-250th-celebration-amid-evacuations/",
//     "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://arc-anglerfish-washpost-prod-washpost.s3.amazonaws.com/public/CB25T7DYUEI7DMMU7BZN2TWFVI_size-normalized.jpg&w=1440",
//     "publishedAt": "2026-07-06T04:15:15Z",
//     "content": "President Donald Trump said Sunday he personally overruled a recommendation to cancel the July Fourth Salute to America event on the National Mall after approaching storms forced a chaotic evacuation… [+103 chars]"
//     },
//     {
//     "source": {
//     "id": "the-washington-post",
//     "name": "The Washington Post"
//     },
//     "author": "Erin Cox, Dan Merica",
//     "title": "Mallory McMorrow drops out of Democratic primary for Michigan Senate seat - The Washington Post",
//     "description": "McMorrow's exit narrowed the field to a contest between Rep. Haley Stevens, the establishment candidate, and Abdul El-Sayed, who is popular on the party's left wing.",
//     "url": "https://www.washingtonpost.com/politics/2026/07/05/mallory-mcmorrow-drops-out-democratic-primary-michigan-senate-seat/",
//     "urlToImage": "https://www.washingtonpost.com/wp-apps/imrs.php?src=https://cloudfront-us-east-1.images.arcpublishing.com/wapo/AJB5IOJ3ORAZBSMMCKHK7M2TTE.jpg&w=1440",
//     "publishedAt": "2026-07-06T02:26:29Z",
//     "content": "State Sen. Mallory McMorrow dropped out of the Democratic Senate primary contest in Michigan on Sunday, narrowing the field in a race critical to determining control of the Senate in the fall.\r\nThe e… [+313 chars]"
//     },
//     {
//     "source": {
//     "id": "associated-press",
//     "name": "Associated Press"
//     },
//     "author": null,
//     "title": "Russian missile and drone attack on Ukraine’s capital kills at least 3 - AP News",
//     "description": "Russia has launched waves of missiles and drones targeting Ukraine's capital, killing at least seven people. The attack began overnight and was still underway Monday morning. It caused a residential building in Kyiv's Podilskyi district to partially collapse.…",
//     "url": "https://apnews.com/article/russia-ukraine-war-july-6-2026-0280e3d86022720fd5fa0236122ad90e",
//     "urlToImage": "https://dims.apnews.com/dims4/default/d8a889d/2147483647/strip/true/crop/5394x3594+0+1/resize/980x653!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F6e%2F21%2F83d5cdb77de0f81202b686f111b4%2Fcb99f78703484f84a92d8a7405d376f0",
//     "publishedAt": "2026-07-06T02:07:48Z",
//     "content": "KYIV, Ukraine (AP) Russia launched waves of missiles and drones targeting Kyiv overnight into Monday that killed at least seven people, authorities said, hours after Ukraines president warned that an… [+1144 chars]"
//     },
//     {
//     "source": {
//     "id": "fox-news",
//     "name": "Fox News"
//     },
//     "author": null,
//     "title": "NYC health officials warn Central Park visitors after Legionnaires’ outbreak grows on Upper East Side - Fox News",
//     "description": "The outbreak is centered around several Upper East Side ZIP codes, with health officials warning residents and recent visitors to seek care quickly if they develop flu-like symptoms.",
//     "url": "https://www.foxnews.com/us/nyc-health-officials-warn-central-park-visitors-legionnaires-outbreak-grows-upper-east-side",
//     "urlToImage": "https://static.foxnews.com/foxnews.com/content/uploads/2026/07/new-yorks-upper-east-side.jpg",
//     "publishedAt": "2026-07-06T01:19:21Z",
//     "content": "A Legionnaires disease outbreak on Manhattans Upper East Side has grown to 14 confirmed cases, New York City health officials said Sunday.\r\nThe cases are tied to ZIP codes 10028, 10128 and 10075, cov… [+3003 chars]"
//     },
//     {
//     "source": {
//     "id": "espn",
//     "name": "ESPN"
//     },
//     "author": "Mark Ogden",
//     "title": "Erling Haaland says Brazil win 'greatest game' in Norway history - ESPN",
//     "description": "Erling Haaland said his two-goal match-winning performance in Norway's 2-1 World Cup round-of-16 victory against Brazil capped an \"insane\" day in his country's history -- and its greatest game.",
//     "url": "https://www.espn.com/soccer/story/_/id/49281422/erling-haaland-brazil-win-greatest-game-norway-history",
//     "urlToImage": "https://a3.espncdn.com/combiner/i?img=%2Fphoto%2F2026%2F0706%2Fr1685083_1024x576_16%2D9.jpg",
//     "publishedAt": "2026-07-06T00:31:00Z",
//     "content": "EAST RUTHERFORD, N.J. -- Erling Haaland said his two-goal, match-winning performance in Norway's 2-1 World Cup round-of-16 victory against Brazil capped an \"insane\" day in his country's history -- an… [+2577 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "CNBC"
//     },
//     "author": "Lee Ying Shan, Fred Imbert",
//     "title": "S&P 500 and Nasdaq futures extend gains after a strong week on Wall Street: Live updates - CNBC",
//     "description": "The Dow climbed nearly 2% last week, putting it within striking distance of 53,000, a level it has never reached.",
//     "url": "https://www.cnbc.com/2026/07/05/stock-market-today-live-updates.html",
//     "urlToImage": "https://image.cnbcfm.com/api/v1/image/108328139-1782745575086-NYSE_Traders-OB-Photo-ALR-20260629-PRESS-7.jpg?v=1782745808&w=1920&h=1080",
//     "publishedAt": "2026-07-06T00:22:00Z",
//     "content": "Stock futures rose Sunday night following a strong week on Wall Street that drove the Dow Jones Industrial Average to record highs.\r\nFutures tied to the 30-stock benchmark added 89 points, 0.17%. S&a… [+2018 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "SportsLine"
//     },
//     "author": null,
//     "title": "England vs. Mexico odds, lines, predictions: 2026 World Cup Round of 16 picks from proven soccer expert - SportsLine",
//     "description": "Martin Green, who is on a 16-6 roll on World Cup picks, reveals his England vs. Mexico best bets in a World Cup 2026 knockout stage match on Sunday",
//     "url": "https://www.sportsline.com/insiders/england-vs-mexico-odds-lines-predictions-2026-world-cup-round-of-16-picks-from-proven-soccer-expert/",
//     "urlToImage": "https://splnhub.cbsistatic.com/i/2026/07/04/695739f1-8547-4617-88c5-186337559c38/usatsi-29285839.jpg",
//     "publishedAt": "2026-07-06T00:00:00Z",
//     "content": "Mexico will try to extend their unbeaten streak to 13 games when they face England in the World Cup Round of 16 on Sunday. The Mexican players will be full of confidence after easing to a 2-0 victory… [+2579 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "TMZ"
//     },
//     "author": "TMZ Staff",
//     "title": "Taylor Swift's Wedding Bouquet Caught By KC Chiefs Player's Sister - TMZ",
//     "description": "Taylor Swift's bouquet toss has a winner ... and it stayed in the Chiefs family.",
//     "url": "https://www.tmz.com/2026/07/05/chiefs-trey-smith-sister-catches-taylor-swift-bouquet/",
//     "urlToImage": "https://imagez.tmz.com/image/3b/16by9/2026/07/05/3ba2ebbde97a4b9c9be987562f7dce39_xl.jpg",
//     "publishedAt": "2026-07-05T23:30:05Z",
//     "content": "Taylor Swift's bouquet toss has a winner ... and it stayed in the Chiefs family.\r\nWe've learned the lucky guest who walked away with Taylor's bouquet was Ashley Smith -- the older sister of Chiefs of… [+1065 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "The Bulwark"
//     },
//     "author": "Sarah Longwell",
//     "title": "Voters are Sounding More and More Like Trump on Birthright Citizenship - The Bulwark",
//     "description": "He lost in court. But he’s bending reality to his warped point of view.",
//     "url": "https://www.thebulwark.com/p/voters-are-sounding-more-like-trump-on-birthright-citizens",
//     "urlToImage": "https://substackcdn.com/image/fetch/$s_!yT1F!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F58f86c2f-bbe5-459f-b7e6-9a43b64f9e3b_3000x2000.jpeg",
//     "publishedAt": "2026-07-05T23:00:43Z",
//     "content": "A MAJORITY OF THE SUPREME COURT decided last week to follow the obvious, black-letter text of the Constitution and uphold birthright citizenship. This should not have been a close call.\r\nBut the ruli… [+2976 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "Science Daily"
//     },
//     "author": null,
//     "title": "Scientists may have finally found how Alzheimer's kills brain cells - ScienceDaily",
//     "description": "Researchers have identified a previously overlooked mechanism of brain cell death that appears to play a major role in Alzheimer&apos;s disease and frontotemporal dementia. The finding could lead to new treatments aimed at slowing neuron loss by interrupting …",
//     "url": "https://www.sciencedaily.com/releases/2026/06/260626124701.htm",
//     "urlToImage": "https://www.sciencedaily.com/images/1920/aging-brain-neurons-cell-death-proteins.webp",
//     "publishedAt": "2026-07-05T22:59:11Z",
//     "content": "Scientists have identified evidence of a previously unknown process that may explain how brain cells die in Alzheimer's disease and frontotemporal dementia (FTD). The discovery, centered on a mechani… [+4779 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "WPTZ"
//     },
//     "author": null,
//     "title": "AUDIO: Delta Flight 'felt a big bang' after apparently being hit by firework while landing in Chicago - WPTZ",
//     "description": "Newly released audio reveals how pilots of a Delta Airlines flight reacted when a plane \"made contact with a firework\" while landing in Chicago.",
//     "url": "https://www.mynbc5.com/article/delta-flight-hit-by-firework-chicago-midway/71826191",
//     "urlToImage": "https://kubrick.htvapps.com/htv-prod/images/2b438faf-f32f-4f5a-8743-c81d44aff202.jpg?crop=1.00xw:0.846xh;0,0&resize=1200:*",
//     "publishedAt": "2026-07-05T22:32:00Z",
//     "content": "A Delta Air Lines flight was apparently struck by fireworks as it descended into Chicago Midway International Airport on Saturday evening, according to air traffic control audio and the airline.\r\nWe … [+1663 chars]"
//     },
//     {
//     "source": {
//     "id": "associated-press",
//     "name": "Associated Press"
//     },
//     "author": "Wyatte Grantham-Philips",
//     "title": "7 OPEC+ countries agree to expand monthly oil production modestly as prices slide - AP News",
//     "description": "A handful of countries in the OPEC+ oil-producing alliance are planning to increase their outputs modestly next month. The Organization of the Petroleum Exporting Countries and its allies announced on Sunday that seven countries would expand oil production by…",
//     "url": "https://apnews.com/article/opec-increase-oil-production-iran-hormuz-bae40a1146cea569ddfdfc39d4867441",
//     "urlToImage": "https://dims.apnews.com/dims4/default/9ced1ac/2147483647/strip/true/crop/1715x1143+142+0/resize/980x653!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2F7d%2Ffc%2F10d871c488fcbbe2f2843b10adc4%2F9ce02e5235ae43ec89bc2c2ea2301449",
//     "publishedAt": "2026-07-05T22:19:00Z",
//     "content": "NEW YORK (AP) A handful of countries in the OPEC+ oil-producing alliance plan to increase their outputs modestly next month, which would bring more oil online after fuel prices have fallen to levels … [+2622 chars]"
//     },
//     {
//     "source": {
//     "id": "associated-press",
//     "name": "Associated Press"
//     },
//     "author": "Andrew Dampf",
//     "title": "Naomi Osaka overpowers Aryna Sabalenka to reach the Wimbledon quarterfinals - AP News",
//     "description": "Naomi Osaka outslugged top-ranked Aryna Sabalenka 6-2, 7-6 (2) to reach the Wimbledon quarterfinals for the first time. Sabalenka had beaten Osaka in all three of her previous matches with Osaka this year including at the same stage of the French Open last mo…",
//     "url": "https://apnews.com/article/wimbledon-results-djokovic-record-sinner-sabalenka-osaka-37a2f45610f2b71aa834c4265a0b6362",
//     "urlToImage": "https://dims.apnews.com/dims4/default/3429ff7/2147483647/strip/true/crop/5894x3927+0+1/resize/980x653!/quality/90/?url=https%3A%2F%2Fassets.apnews.com%2Fe1%2F33%2F02a377af9d9cf52938046df124fd%2F1ef06a9c170b470db0e4c8d83ad5b629",
//     "publishedAt": "2026-07-05T22:13:00Z",
//     "content": "LONDON (AP) When power meets power, getting in the first blow can sometimes be the key.\r\nIn a matchup of two of the hardest hitters on tour, that was Naomi Osakas strategy against top-ranked Aryna Sa… [+5125 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "Newser"
//     },
//     "author": "Jenn Gidman",
//     "title": "Biggest Digital Camera Ever Will Take Pics for Next Decade - Newser",
//     "description": "Vera C. Rubin Observatory will shoot hundreds of images daily from its perch in Chile",
//     "url": "https://www.newser.com/story/392016/biggest-digital-camera-ever-will-take-pics-for-next-decade.html",
//     "urlToImage": "https://cdn.newser.com/image/1695620-12-20260705171002.jpeg",
//     "publishedAt": "2026-07-05T21:40:00Z",
//     "content": "The largest digital camera ever built is starting to capture images of unseen corners of the universe. The Vera C. Rubin Observatory has officially begun its cosmic survey, meant to capture swaths of… [+1605 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "BBC News"
//     },
//     "author": null,
//     "title": "Super typhoon Bavi nears Pacific islands with huge wind gusts - BBC",
//     "description": "The storm, with winds of nearly 290km/h (180mph) and gusts of 350km/h, is lashing the island of Rota.",
//     "url": "https://www.bbc.com/news/articles/cr7xpgx50jxo",
//     "urlToImage": "https://ichef.bbci.co.uk/news/1024/branded_news/fbd8/live/9a9d7c00-78b2-11f1-b521-65ff63ab8f29.jpg",
//     "publishedAt": "2026-07-05T21:04:55Z",
//     "content": "\"I cannot afford to lose so many days. It hurts,\" she said. \"Because I just started, whatever we're making right now is just for rent, utilities, and my people, and supplies. I don't even pay myself … [+4 chars]"
//     },
//     {
//     "source": {
//     "id": null,
//     "name": "Entertainment Weekly"
//     },
//     "author": "https://www.facebook.com/entertainmentweekly",
//     "title": "Taylor Swift sang, Travis Kelce cried during their 20-minute vows to each other, wedding guests say - Entertainment Weekly",
//     "description": "Reports flooding out from Taylor Swift and Travis Kelce's fairy tale wedding on Friday detail 20-minute vows the couple read to each other from gold books, with Swift singing part of hers and Kelce crying through both.",
//     "url": "https://ew.com/taylor-swift-sang-and-travis-kelce-cried-during-their-20-minute-wedding-vows-12012160",
//     "urlToImage": "https://ew.com/thmb/17aJSivwQCBOgVt-XfU4ninH66g=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Taylor-Swift-and-Travis-Kelce-120623-ac37faa9b08645ea8665b9b8bfb4e990.jpg",
//     "publishedAt": "2026-07-05T20:57:09Z",
//     "content": "Touching details are still emerging from Taylor Swift and Travis Kelce's fairy tale wedding, two days after it took place at New York City's Madison Square Garden.\r\nFans were bowled over to learn tha… [+2149 chars]"
//     }
// ]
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
