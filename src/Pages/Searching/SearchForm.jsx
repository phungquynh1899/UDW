import { useEffect, useState } from "react"
import { fetchSearchResult } from "../../redux/search/searchSlide"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom";
function SearchForm() {
	const [searchString, setSearchString] = useState("")
	const navigate = useNavigate();
	const dispatch = useDispatch()
	const kq = useSelector(state => state.search)
	//gọi api 
	useEffect(() => {
		if (searchString !== '') {
			dispatch(fetchSearchResult(searchString))
			
			
		}

	}, [searchString])

	return (
		<>
			<form 
			onSubmit={(e) => e.preventDefault()}
			className="d-flex input-group w-auto">
				<input
					key='searchForm'
					type="search"
					className="form-control"
					placeholder="search"
					aria-label="Search"
					value={searchString}
					onChange={(event) => {
						
						setSearchString(event.target.value)
					}}
					onKeyPress={(event) => {
					 if (event.key === "Enter"){
						
						// setSearchString(event.target.value)
						navigate(`/search?q=${searchString}`)
					 }
					
					}
					}
				/>
				<button
					data-mdb-ripple-init
					className="btn btn-outline-dark"
					type="button"
					data-mdb-ripple-color="dark"
					onClick={(event) => {
						
						navigate(`/search?q=${searchString}`)
					}}
				>
					<i class="fa-solid fa-magnifying-glass"></i>
				</button>
			</form>
		</>
	)
}
export default SearchForm