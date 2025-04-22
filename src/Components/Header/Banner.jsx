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
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br></br> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Banner;