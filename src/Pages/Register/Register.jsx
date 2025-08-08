function Register() {
	return (
		<>
			<div className="d-flex align-items-center justify-content-center vh-100">
				<div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px" }}>
					<h3 className="text-center mb-4">Register</h3>
					<form>
						<div className="mb-3">
							<label for="name" className="form-label">Full Name</label>
							<input type="text" className="form-control" id="name" placeholder="Enter full name" required />
						</div>
						<div className="mb-3">
							<label for="email" className="form-label">Email address</label>
							<input type="email" className="form-control" id="email" placeholder="Enter email" required />
						</div>
						<div className="mb-3">
							<label for="password" className="form-label">Password</label>
							<input type="password" className="form-control" id="password" placeholder="Enter password" required />
						</div>
						<div className="mb-3">
							<label for="confirmPassword" className="form-label">Confirm Password</label>
							<input type="password" className="form-control" id="confirmPassword" placeholder="Confirm password" required />
						</div>
						<button type="submit" className="btn btn-primary w-100">Register</button>
					</form>
					<p className="text-center mt-3">
						Already have an account? <a href="login.html">Login here</a>
					</p>
				</div>
			</div>
		</>
	)
}
export default Register;