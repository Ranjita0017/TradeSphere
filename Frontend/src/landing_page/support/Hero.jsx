function Hero() {
    return ( 
       <section className="container-fluid" id="supportHero">
            <div className="p-4 mb-5" id="supportWrapper">
                <h4>Support portal</h4>
                <a href="">Track tickets</a>
            </div>
            <div className="row mb-5" id="supportWrapper">
                <div className="col-5 p-4" >
                    <h3 className="fs-4">Search for an answer or browse help topics to create a ticket</h3>
                    <input placeholder="Eg. How do I activate F&O, why is my order getting rejected.." className="mb-3"/> <br/>
                    <div className="mb-4">
                        <a href="">Track account opening</a>
                        <a href="">Track segment activation </a>
                        <a href="">Intraday margins </a>
                        <a href="">kite user manual </a>
                    </div>
                </div>
                <div className="col-2"></div>
                <div className="col-5 p-4">
                    <h3>Featured</h3>
                    <ol>
                        <li className="mb-2"><a href="">Current takeovers and delisting- January 2027</a><br/></li>
                        <li><a href="">Latest Intraday leverages- MIS & CO</a></li>
                    </ol>
                </div>
            </div>
       </section>
     );
}

export default Hero;