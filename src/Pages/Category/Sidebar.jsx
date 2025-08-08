function Sidebar(){
    return (
        <>
        <aside className="col-3 mb-4">
						{/* Categories */}
						<div className="card mb-4">
							<div className="card-header">
								<h5 className="mb-0">Categories</h5>
							</div>
							<ul className="list-group list-group-flush">
								<li className="list-group-item">
									<input className="form-check-input me-1" type="checkbox" value="" id="category1" />
									<label className="form-check-label" for="category1">Category 1</label>
								</li>
								<li className="list-group-item">
									<input className="form-check-input me-1" type="checkbox" value="" id="category2" />
									<label className="form-check-label" for="category2">Category 2</label>
								</li>
								<li className="list-group-item">
									<input className="form-check-input me-1" type="checkbox" value="" id="category3" />
									<label className="form-check-label" for="category3">Category 3</label>
								</li>
							</ul>
						</div>

						{/* Price Range */}
						<div className="card">
							<div className="card-header">
								<h5 className="mb-0">Price Range</h5>
							</div>
							<div className="card-body">
								<label for="priceRange" className="form-label">Select Price Range</label>
								<input type="range" className="form-range" min="0" max="100" id="priceRange" />
								<div className="d-flex justify-content-between">
									<span>$0</span>
									<span>$100</span>
								</div>
							</div>
						</div>
					</aside>


        </>
    )
}

export default Sidebar