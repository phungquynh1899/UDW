import ProductCard from '../ProductCard/ProductCard'
import { useState } from "react";
function ProductGrid({ productList }) {
    //để phân trang
    const [currentPage, setCurrentPage] = useState(1)
    ///tìm tổng số sản phẩm
    const numberOfItems = productList.length
    const limit = 8
    //xac dinh tong so trang
    const numberOfPages = Math.ceil(numberOfItems / limit)
    const skip = (currentPage - 1) * 8
    //phân trang trong đây luôn vì đã có productList rồi, ko gọi api nữa
    productList = productList.slice(skip, skip + limit)
    //array cho pagination
    const arrayForPagination = [];
    for (let i = 1; i <= numberOfPages; i++) {
        arrayForPagination.push(i)
    }

    return (
        <>
            {productList.map((item) => {
                return (
                    <ProductCard item={item} key={item.id} />
                )
            })}
            
            <div className = "container-fluid">
                <nav class="d-flex justify-content-center my-3">
                    <ul class="pagination">
                        <li
                            class={(currentPage === 1) ? 'page-item disabled' : 'page-item'}
                        >
                            <button
                                class="page-link"
                                onClick={() => {
                                    setCurrentPage(currentPage - 1)
                                }}
                            >Previous</button>
                        </li>

                        {arrayForPagination.map(item => {
                            return (
                                <li class="page-item" aria-current="page" key={item}>
                                    <button
                                        class={(currentPage === item ? 'active page-link' : 'page-link')}

                                        onClick={() => {
                                            setCurrentPage(item)
                                        }}
                                    > {item} </button>
                                </li>
                            )
                        })}
                        <li class={(currentPage === numberOfPages) ? 'page-item disabled' : 'page-item'}>
                            <button
                                class='page-link'
                                onClick={() => {
                                    setCurrentPage(currentPage + 1)
                                }}
                            >Next</button>
                        </li>
                    </ul>
                </nav>
            </div>





        </>
    )
}
export default ProductGrid