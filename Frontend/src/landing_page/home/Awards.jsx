function Awards() {
    return ( 
        <div className="container">
            <div className="row">
                <div className="col-6 p-5">
                    <img src="Media/Images/largestBroker.svg" alt="largest_broker"/>
                </div>
                <div className="col-6 p-5">
                    <h1 className="mt-5">Largest Stock broker in India</h1>
                    <p className="mb-5">2+ million zerodha clients contribute over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li>Futures and Options</li>
                                <li className="mt-2">Commodity derivatives</li>
                                <li className="mt-2">Currency Derivatives</li>
                            </ul>
                        </div>
                        <div className="col-6">
                             <ul>
                                <li>Stocks & IPOs</li>
                                <li className="mt-2">Direct mutual funds</li>
                                <li className="mt-2">Bonds & Govt. securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src="/Media/Images/pressLogos.png" style={{width:"90%"}}/>
                </div>
            </div>
        </div>
    );
}

export default Awards;