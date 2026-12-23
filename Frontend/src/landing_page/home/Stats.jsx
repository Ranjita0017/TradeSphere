function Stats() {
    return ( 
        <div className="container p-3">
            <div className="row p-5">
                <div className="col-6 p-5">
                    <h1 className="fs-2 mb-5">Trust with confidence</h1>

                    <h2 className="fs-4">Customer first always</h2>
                    <p className="text-muted mb-3">That's why 1.3+ crore customers trust zerodha with 3.5+ lakh crores worth of equity investment</p>

                    <h2 className="fs-4">No spam or gimmicks</h2>
                    <p className="text-muted mb-3">No gimmicks,span, "gammification", or push notifications.High quality apps that you use at your pace, the way you like</p>

                    <h2 className="fs-4">The zerodha universe</h2>
                    <p className="text-muted mb-3">Not just an app, but a whole eco system. Our investment in 30+ fintech startups offer you tailored services specific to your needs.</p>

                    <h2 className="fs-4">Do better with money</h2>
                    <p className="text-muted mb-3">With initiatives like nudge and kill switch, we dont just facilitate transactions but actively help you do better with money </p>
                </div>
                <div className="col-6 p-5">
                    <img src="Media/Images/ecosystem.png" style={{width:"90%"}}/>
                    <div className="text-center mb-5">
                        <a href="" className="mx-5" style={{textDecoration:"none"}}>Explore <i class="fa-solid fa-right-long"></i></a>
                        <a href="" style={{textDecoration:"none"}}>Try kite demo <i class="fa-solid fa-right-long"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;