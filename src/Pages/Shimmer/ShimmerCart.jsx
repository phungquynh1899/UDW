import React from 'react';

function ShimmerCart() {
    return (
        <>
            <section className="container-fluid">
                <div className="row">
                    {new Array(8).fill(0).map((_, index) => {
                        return (
                            <div className="col-lg-3 col-md-4 col-sm-6 mb-4" key={index}>
                                <div className="card p-3 shadow-sm">
                                    {/* Shimmer effect placeholder for image */}
                                    <div className="placeholder" style={{ 
                                        height: "180px", 
                                        background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", 
                                        animation: "shimmer 1.5s infinite" 
                                    }}></div>

                                    <div className="card-body">
                                        {/* Shimmer effect for title */}
                                        <h5 className="card-title placeholder" style={{ 
                                            height: "20px", 
                                            background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", 
                                            animation: "shimmer 1.5s infinite" 
                                        }}></h5>

                                        {/* Shimmer effect for text */}
                                        <p className="card-text">
                                            <span className="placeholder" style={{ 
                                                width: "70%", 
                                                height: "15px", 
                                                background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", 
                                                animation: "shimmer 1.5s infinite" 
                                            }}></span>
                                            <br />
                                            <span className="placeholder" style={{ 
                                                width: "40%", 
                                                height: "15px", 
                                                background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", 
                                                animation: "shimmer 1.5s infinite" 
                                            }}></span>
                                        </p>

                                        {/* Shimmer effect for footer */}
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="placeholder" style={{
                                                width: "40%", 
                                                height: "15px", 
                                                background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", 
                                                animation: "shimmer 1.5s infinite" 
                                            }}></span>
                                            <button className="btn btn-primary disabled placeholder" 
                                                    style={{ 
                                                        width: "60%", 
                                                        height: "36px", 
                                                        background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)", 
                                                        animation: "shimmer 1.5s infinite" 
                                                    }} 
                                                    aria-hidden="true">
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </>
    );
}

export default ShimmerCart;
