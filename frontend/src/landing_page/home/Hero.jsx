import React from 'react';
import { Link } from "react-router-dom";

function Hero() {
    return (
        <div className='container p-5'>
            <div className="row text-center">
                <img src='/media/images/homeHero.png' className='mb-5' alt="Hero" />

                <h1>Invest in Everything</h1>

                <p>Online platform to invest in Stocks, derivatives, mutual funds.</p>

                <Link
                    to="/signup"
                    className="p-2 btn btn-primary fs-5"
                    style={{ width: "22%", margin: "0 auto" }}
                >
                    Signup Now
                </Link>
            </div>
        </div>
    );
}

export default Hero;