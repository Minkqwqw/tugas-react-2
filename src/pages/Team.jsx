const Team = () => (
  <section>
    <div className="container marketing justify-content-center align-items-center">
      <div className="row">
        <h1 className="text-center mb-5">Nama Tim Kita</h1>
        {[1, 2, 3].map((i) => (
          <div className="col-lg-4" key={i}>
            <svg className="bd-placeholder-img rounded-circle" width="140" height="140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placeholder" preserveAspectRatio="xMidYMid slice" focusable="false"><title>Placeholder</title><rect width="100%" height="100%" fill="var(--bs-secondary-color)"></rect></svg>
            <h2 className="fw-normal">Heading {i}</h2>
            <p>Some representative placeholder content for the three columns of text.</p>
            <p><a className="btn btn-secondary" href="#">View details »</a></p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Team;