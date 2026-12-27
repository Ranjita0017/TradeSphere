function RightSection({productName, productDescription, learnMore, imageUrl}) {
    return ( 
       <div className="container mt-5 mb-5">
            <div className="row p-5">
                <div className="col-5">
                    <h1>{productName}</h1>
                    <p>{productDescription}</p>
                    <a href={learnMore} style={{textDecoration:"none"}}>Learn More <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
                <div className="col-1"></div>
                <div className="col-5">
                    <img src={imageUrl}/>
                </div>
            </div>
       </div>
     );
}

export default RightSection;