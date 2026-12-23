import React from "react";

function Hero() {
  return (
    <section className="support-hero">
      <div className="container py-5">
        <div className="row align-items-center mb-4">
          <div className="col-8">
            <h1 className="support-title mb-0">Support Portal</h1>
          </div>
          <div className="col-4 text-end">
            <a href="#" className="btn btn-primary px-3">
              My tickets
            </a>
          </div>
        </div>

        <div className="row">
          <div className="col-12">
            <div className="support-search">
              <i className="fa fa-search" aria-hidden="true"></i>
              <input
                type="text"
                placeholder="Eg: How do I open my account, How do i activate F&O..."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;