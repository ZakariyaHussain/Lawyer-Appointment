import React from 'react';

const Banner = () => {
    return (
        <>
            <div
                className="hero min-h-screen w-<100% - 20px> mx-auto"
                style={{
                    backgroundImage:
                        "url(/banner-img-1.png)",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">
                    <div className="">
                        <h1 className="mb-5 text-5xl font-extrabold">It avoids subjective claims or<br></br> exaggeration that might raise red <br></br> flags legally</h1>
                        <p className="mb-5">
                        Dedicated and results-driven lawyer with expertise in civil, criminal, and corporate law. Committed to delivering clear legal guidance and<br></br>  strong representation.Focused on protecting client interests with integrity, professionalism, and strategic solutions.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Banner;