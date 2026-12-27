function LeftSection({
    imageUrl, productName, productDescription, tryDemo, learnMore, googlePlay, appStore}){
    return (
        <div className="container mt-5 mb-5">
            <div className="row mt-5">
                <div className="col-5 p-5">
                    <img src={imageUrl}/>
                </div>
                <div className="col-2"></div>
                <div className="col-5 p-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <div>
                        <a href={tryDemo} style={{ textDecoration: "none" }}>Try demo  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                        <a href={learnMore} style={{marginLeft:"60px", textDecoration:"none"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                    <div className="mt-4">
                        <a href={googlePlay}><img src="Media/Images/googlePlayBadge.svg"/></a>
                        <a href={appStore} style={{marginLeft:"30px"}}><img src="Media/Images/appstoreBadge.svg"/></a>
                    </div>
                </div>
            </div>
        </div>
      );
}

export default LeftSection;