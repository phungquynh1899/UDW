import { useSelector } from "react-redux"
import ProductCard from "../ProductCard/ProductCard"
function searchResult() {
    const searchResult = useSelector(state => state.search.searchResult)
    const total = useSelector(state => state.search.total)
    
    return (
        <>
            <section className="container-fluid">
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {
                        searchResult.map(item => {
                            return (
                                <ProductCard item={item} />
                            )
                        })
                    }
                </div>
                <div className="d-flex justify-content-center">
                    {/* <button
					className='btn btn-primary'
					onClick={()=>{
						setSkip(skip+10)
					}}
				>More products</button> */}
                </div>

            </section>
        </>
    )
}
export default searchResult