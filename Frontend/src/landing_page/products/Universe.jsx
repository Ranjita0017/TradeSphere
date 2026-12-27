function Universe() {
    return ( 
        <div className="container mt-5">
            <div className="row text-center mb-5">
                <h1>The Zerodha Universe</h1>
                <p> Extend your trading and investment experience even further with ourpartner platforms</p>
            </div>
            <div className="row text-center">
                <div className="col-4 p-3 mt-5">
                    <img src="Media/Images/smallcaseLogo.png" style={{width:"50%"}}/>
                    <p className="text-small text-muted mt-3">Thematic investment platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="Media/Images/streakLogo.png" style={{width:"40%"}}/>
                    <p className="text-small text-muted mt-3">ALgo & strategy platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="Media/Images/sensibullLogo.svg" style={{width:"50%"}}/>
                    <p className="text-small text-muted mt-3">Options Trading platform</p>
                </div>
            </div>
            <div className="row text-center">
                <div className="col-4 p-3 mt-5">
                    <img src="Media/Images/zerodhaFundhouse.png" style={{width:"50%"}}/>
                    <p className="text-small text-muted mt-3">Asset management</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="Media/Images/goldenpiLogo.png" style={{width:"50%"}}/>
                    <p className="text-small text-muted mt-3">Bonds trading platform</p>
                </div>
                <div className="col-4 p-3 mt-5">
                    <img src="Media/Images/dittoLogo.png" style={{width:"40%"}}/>
                    <p className="text-small text-muted mt-3">Insurance</p>
                </div>
                <button className="p-2 btn btn-primary fs-5 mt-4 mb-5" style={{width:"15%", margin:"0 auto"}}>SignUp Now</button>
            </div>
        </div>
     );
}

export default Universe;