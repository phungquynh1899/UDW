import { useState, useEffect } from "react";
import { useParams, redirect, Link } from "react-router-dom";
import useCartFunction from "../../utils/Cart";
import Sidebar from "./Sidebar";
import ProductGrid from "./ProductGrid";
import ShimmerCart from "../Shimmer/ShimmerCart";
import { useSelector } from "react-redux";

function Category() {
    //tất cả các hooks bắt buộc phải viết đầu tiên
    const { category } = useParams('category')
    const [productList, setProductList] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const categoryList = useSelector(state => state.category.categoryList)

    //lấy dữ liệu, dependency là category, nếu không, thì khi mình chuyển từ smartphone sang furniture chẳng hạn, category đổi nhưng api không được gọi
    useEffect(() => {
        
        setLoading(true) //nếu không set thì khi chuyển từ category này sang category kia, chỉ có category là thay đổi , con loading dù re-render bao nhiêu lần vẫn là false sau lần đầu tiên 
        fetchProductByCategory(category)
    }, [category])

    async function fetchProductByCategory(category) {
        try {
            const data = await fetch('https://dummyjson.com/products/category/' + category + '/?delay=1000')
            const ketqua = await data.json() //data.json là async function
            setProductList(ketqua.products)
             //do setProductList là async function nên console.log ngay sẽ in ra null
        }
        catch (error) {
            setError(true)
        }
        finally {
            setLoading(false)
        }
    }

    if (error) {
        return redirect('/error')
    }

    return (
        <>

            {/* Breadcrumb Begin */}
            <div className="breadcrumb-option">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="breadcrumb__links">
                                <a href="./index.html"><i className="fa fa-home"></i> Home</a>
                                <span>Shop</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Breadcrumb End */}

            {/* Shop Section Begin */}
            <section className="shop spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-md-3">
                            <div className="shop__sidebar">
                                <div className="sidebar__categories">
                                    <div className="section-title">
                                        <h4>Categories</h4>
                                    </div>
                                    <div className="categories__accordion">
                                        <div className="accordion" id="accordionExample">

                                            {categoryList.map((item, index) => {
                                                return (
                                                    <>
                                                        <div className="card">
                                                            <div className="card-heading">
                                                                <a data-toggle="collapse" data-target={`#item${index}`}>{item.name}</a>
                                                            </div>
                                                            <div id={`item${index}`} className="collapse" data-parent="#accordionExample">
                                                                <div className="card-body">
                                                                    <ul>
                                                                        <li><a href="#">Coats</a></li>
                                                                        <li><a href="#">Jackets</a></li>
                                                                        <li><a href="#">Dresses</a></li>
                                                                        <li><a href="#">Shirts</a></li>
                                                                        <li><a href="#">T-shirts</a></li>
                                                                        <li><a href="#">Jeans</a></li>
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )
                                            })}




                                        </div>
                                    </div>
                                </div>
                                <div className="sidebar__filter">
                                    <div className="section-title">
                                        <h4>Shop by price</h4>
                                    </div>
                                    <div className="filter-range-wrap">
                                        <div className="price-range ui-slider ui-corner-all ui-slider-horizontal ui-widget ui-widget-content"
                                            data-min="33" data-max="99"></div>
                                        <div className="range-slider">
                                            <div className="price-input">
                                                <p>Price:</p>
                                                <input type="text" id="minamount" />
                                                <input type="text" id="maxamount" />
                                            </div>
                                        </div>
                                    </div>
                                    <a href="#">Filter</a>
                                </div>
                                <div className="sidebar__sizes">
                                    <div className="section-title">
                                        <h4>Shop by size</h4>
                                    </div>
                                    <div className="size__list">
                                        <label for="xxs">
                                            xxs
                                            <input type="checkbox" id="xxs" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="xs">
                                            xs
                                            <input type="checkbox" id="xs" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="xss">
                                            xs-s
                                            <input type="checkbox" id="xss" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="s">
                                            s
                                            <input type="checkbox" id="s" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="m">
                                            m
                                            <input type="checkbox" id="m" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="ml">
                                            m-l
                                            <input type="checkbox" id="ml" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="l">
                                            l
                                            <input type="checkbox" id="l" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="xl">
                                            xl
                                            <input type="checkbox" id="xl" />
                                            <span className="checkmark"></span>
                                        </label>
                                    </div>
                                </div>
                                <div className="sidebar__color">
                                    <div className="section-title">
                                        <h4>Shop by size</h4>
                                    </div>
                                    <div className="size__list color__list">
                                        <label for="black">
                                            Blacks
                                            <input type="checkbox" id="black" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="whites">
                                            Whites
                                            <input type="checkbox" id="whites" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="reds">
                                            Reds
                                            <input type="checkbox" id="reds" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="greys">
                                            Greys
                                            <input type="checkbox" id="greys" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="blues">
                                            Blues
                                            <input type="checkbox" id="blues" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="beige">
                                            Beige Tones
                                            <input type="checkbox" id="beige" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="greens">
                                            Greens
                                            <input type="checkbox" id="greens" />
                                            <span className="checkmark"></span>
                                        </label>
                                        <label for="yellows">
                                            Yellows
                                            <input type="checkbox" id="yellows" />
                                            <span className="checkmark"></span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9 col-md-9">
                            <div className="row">

                                {loading ? <ShimmerCart /> : <ProductGrid productList={productList} />}

                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Shop Section End */}

        </>
    )
}
export default Category;