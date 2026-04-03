const Login = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="card border-0 shadow-lg p-4" style={{ width: '100%', maxWidth: '400px', borderRadius: '15px', background: '#1f242d' }}>
        <div className="card-body text-white">
          <h3 className="text-center mb-4 font-weight-bold">Welcome Back</h3>
          <form>
            <div className="mb-3">
              <label className="form-label small">Email Address</label>
              <input type="email" className="form-control bg-dark border-secondary text-white" placeholder="name@example.com" />
            </div>
            <div className="mb-4">
              <label className="form-label small">Password</label>
              <input type="password" className="form-control bg-dark border-secondary text-white" placeholder="••••••••" />
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">Sign In</button>
          </form>
          <p className="text-center mt-4 small text-secondary">
            Don't have an account? <a href="#" className="text-primary text-decoration-none">Sign Up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;