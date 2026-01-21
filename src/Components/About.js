import React from "react";
import aboutImg from "./assets/about.webp"

export default function About() {
    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="bg-dark text-white text-center py-5">
                <div className="container">
                    <h1 className="display-4 fw-bold">About Luxe Threads</h1>
                    <p className="lead">Luxury Linen Wear for the Modern Gentleman</p>
                </div>
            </section>

            {/* Brand Story */}
            <section className="py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6 mb-4 mb-md-0">
                            <img
                                src={aboutImg}
                                alt="Our Story"
                                className="img-fluid rounded shadow"
                            />
                        </div>
                        <div className="col-md-6">
                            <h2 className="fw-bold mb-3">Our Story</h2>
                            <p className="text-muted">
                                Founded with a passion for elegance and comfort, <b>Luxe Threads</b> is a premium
                                men’s clothing brand specializing in fine linen wear. We believe true luxury lies in
                                timeless design, quality craftsmanship, and sustainable fashion.
                            </p>
                            <p className="text-muted">
                                Every piece in our collection is thoughtfully designed to give the modern gentleman
                                effortless style — whether it’s a relaxed weekend look or a refined evening fit.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className="bg-light py-5">
                <div className="container text-center">
                    <h2 className="fw-bold mb-4">Our Philosophy</h2>
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <h5 className="fw-bold">Quality First</h5>
                            <p className="text-muted">
                                We use only the finest fabrics and ensure every detail is tailored to perfection.
                            </p>
                        </div>
                        <div className="col-md-4 mb-4">
                            <h5 className="fw-bold">Timeless Style</h5>
                            <p className="text-muted">
                                Our designs blend tradition with modern minimalism, creating looks that never go out of style.
                            </p>
                        </div>
                        <div className="col-md-4 mb-4">
                            <h5 className="fw-bold">Sustainability</h5>
                            <p className="text-muted">
                                From eco-friendly fabrics to ethical sourcing, we are committed to responsible fashion.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-5 text-center">
                <div className="container">
                    <h2 className="fw-bold">Join the Luxe Lifestyle</h2>
                    <p className="text-muted">
                        Discover our latest collection and experience the true essence of luxury linen wear.
                    </p>
                    <a href="/shop" className="btn btn-dark px-4 mt-3">
                        Explore Collection
                    </a>
                </div>
            </section>
        </div>
    );
}
