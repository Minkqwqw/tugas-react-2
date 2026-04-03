const Contact = () => (
  <section>
    <div className="container">
      <h1 className="text-center mb-5">Contact Us</h1>
      <form>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" />
        </div>
        <button type="submit" className="btn btn-primary mt-5">Submit</button>
      </form>
    </div>
  </section>
);
export default Contact;