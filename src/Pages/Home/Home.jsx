import { useEffect, useRef, useState } from "react"
import Feature from "../Feature/Feature"
import ProductCard from "../ProductCard/ProductCard"
import Error from '../Error/Error'
import ShimmerCart from "../Shimmer/ShimmerCart"
function Home() {
	//home page hiển thị 10 sản phẩm đầu tiên 
	const [productList, setProductList] = useState([]) 
	const [loading, setLoading ] = useState(true)
	const [error, setError] = useState(false)
	const [skip, setSkip] = useState(0)
	//3. sử dụng useRef để giải quyết vụ gọi api 2 lần của setLoading
	const isTheFirstRender = useRef(true)
	//gọi api
	useEffect(()=>{
		//nếu l
		if(isTheFirstRender.current){
			isTheFirstRender.current = false
			return 
		}
		fetchDataForHomePage()
	},[skip])
	
	async function fetchDataForHomePage() {
		try{
			
			const data = await fetch('https://dummyjson.com/products?limit=10&skip='+skip)
			const result = await data.json()
			//nối list mới vào list cũ,
			setProductList(previousList=>[...previousList, ...result.products])
		}
		catch(error){
			setError(true)
		}
		finally{

			setLoading(false)
		}
	}
	if(error){
		return <Error />
	}

	if(loading){
		return <ShimmerCart />
	}
	//shimmer khi chưa có dữ liệu
	return (
		<>
			{/* <Feature />
			{/* product area  */}
			{/*<section classNameNameName="container-fluid">
				<div classNameNameName="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
					{
						productList.map(item=>{
							return (
								<ProductCard item={item} key={item.id}/> 
							)
						})
					}
				</div>
				<div classNameNameName="d-flex justify-content-center">
				<button
					classNameNameName='btn btn-primary'
					onClick={()=>{
						setSkip(skip+10)
					}}
				>More products</button>
				</div>
			
			</section> */}
			{/* Categories Section Begin */}
    <section className="categories">
        <div className="container-fluid">
            <div className="row">
                <div className="col-lg-6 p-0">
                    <div className="categories__item categories__large__item set-bg"
                    style={{backgroundImage: "url('img/categories/category-1.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="categories__text">
                        <h1>Women’s fashion</h1>
                        <p>Sitamet, consectetur adipiscing elit, sed do eiusmod tempor incidid-unt labore
                        edolore magna aliquapendisse ultrices gravida.</p>
                        <a href="#">Shop now</a>
                    </div>
                </div>
            </div>
            <div className="col-lg-6">
                <div className="row">
                    <div className="col-lg-6 col-md-6 col-sm-6 p-0">
                        <div className="categories__item set-bg" style={{backgroundImage: "url('img/categories/category-2.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                            <div className="categories__text">
                                <h4>Men’s fashion</h4>
                                <p>358 items</p>
                                <a href="#">Shop now</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 p-0">
                        <div className="categories__item set-bg" style={{backgroundImage: "url('img/categories/category-3.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                            <div className="categories__text">
                                <h4>Kid’s fashion</h4>
                                <p>273 items</p>
                                <a href="#">Shop now</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 p-0">
                        <div className="categories__item set-bg" style={{backgroundImage: "url('img/categories/category-4.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                            <div className="categories__text">
                                <h4>Cosmetics</h4>
                                <p>159 items</p>
                                <a href="#">Shop now</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-sm-6 p-0">
                        <div className="categories__item set-bg" style={{backgroundImage: "url('img/categories/category-5.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                            <div className="categories__text">
                                <h4>Accessories</h4>
                                <p>792 items</p>
                                <a href="#">Shop now</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
{/* Categories Section End */}

{/* Product Section Begin */}
<section className="product spad">
    <div className="container">
        <div className="row">
            <div className="col-lg-4 col-md-4">
                <div className="section-title">
                    <h4>New product</h4>
                </div>
            </div>
            
        </div>
        <div className="row property__gallery">
		{productList.map(item=>{
							return (
								<ProductCard item={item} key={item.id}/> 
							)
						})
					}
           
        </div>
		<div className="d-flex justify-content-center">
				<button
					className='btn btn-danger'
					onClick={()=>{
						setSkip(skip+10)
					}}
				>More products</button>
				</div>
    </div>
</section>
{/* Product Section End */}

{/* Banner Section Begin */}
<section className="banner set-bg" style={{backgroundImage: "url('img/banner/banner-1.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
    <div className="container">
        <div className="row">
            <div className="col-xl-7 col-lg-8 m-auto">
                <div className="banner__slider owl-carousel">
                    <div className="banner__item">
                        <div className="banner__text">
                            <span>The Chloe Collection</span>
                            <h1>The Project Jacket</h1>
                            <a href="#">Shop now</a>
                        </div>
                    </div>
                    <div className="banner__item">
                        <div className="banner__text">
                            <span>The Chloe Collection</span>
                            <h1>The Project Jacket</h1>
                            <a href="#">Shop now</a>
                        </div>
                    </div>
                    <div className="banner__item">
                        <div className="banner__text">
                            <span>The Chloe Collection</span>
                            <h1>The Project Jacket</h1>
                            <a href="#">Shop now</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
{/* Banner Section End */}

{/* Trend Section Begin */}
<section className="trend spad">
    <div className="container">
        <div className="row">
            <div className="col-lg-4 col-md-4 col-sm-6">
                <div className="trend__content">
                    <div className="section-title">
                        <h4>Hot Trend</h4>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/ht-1.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Chain bucket bag</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/ht-2.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Pendant earrings</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/ht-3.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Cotton T-Shirt</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-4 col-sm-6">
                <div className="trend__content">
                    <div className="section-title">
                        <h4>Best seller</h4>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/bs-1.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Cotton T-Shirt</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/bs-2.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Zip-pockets pebbled tote <br />briefcase</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/bs-3.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Round leather bag</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-4 col-sm-6">
                <div className="trend__content">
                    <div className="section-title">
                        <h4>Feature</h4>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/f-1.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Bow wrap skirt</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/f-2.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Metallic earrings</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                    <div className="trend__item">
                        <div className="trend__item__pic">
                            <img src="img/trend/f-3.jpg" alt="" />
                        </div>
                        <div className="trend__item__text">
                            <h6>Flap cross-body bag</h6>
                            <div className="rating">
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                                <i className="fa fa-star"></i>
                            </div>
                            <div className="product__price">$ 59.0</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
{/* Trend Section End */}

{/* Discount Section Begin */}
<section className="discount">
    <div className="container">
        <div className="row">
            <div className="col-lg-6 p-0">
                <div className="discount__pic">
                    <img src="img/discount.jpg" alt="" />
                </div>
            </div>
            <div className="col-lg-6 p-0">
                <div className="discount__text">
                    <div className="discount__text__title">
                        <span>Discount</span>
                        <h2>Summer 2019</h2>
                        <h5><span>Sale</span> 50%</h5>
                    </div>
                    <div className="discount__countdown" id="countdown-time">
                        <div className="countdown__item">
                            <span>22</span>
                            <p>Days</p>
                        </div>
                        <div className="countdown__item">
                            <span>18</span>
                            <p>Hour</p>
                        </div>
                        <div className="countdown__item">
                            <span>46</span>
                            <p>Min</p>
                        </div>
                        <div className="countdown__item">
                            <span>05</span>
                            <p>Sec</p>
                        </div>
                    </div>
                    <a href="#">Shop now</a>
                </div>
            </div>
        </div>
    </div>
</section>
{/* Discount Section End */}

{/* Services Section Begin */}
<section className="services spad">
    <div className="container">
        <div className="row">
            <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="services__item">
                    <i className="fa fa-car"></i>
                    <h6>Free Shipping</h6>
                    <p>For all oder over $99</p>
                </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="services__item">
                    <i className="fa fa-money"></i>
                    <h6>Money Back Guarantee</h6>
                    <p>If good have Problems</p>
                </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="services__item">
                    <i className="fa fa-support"></i>
                    <h6>Online Support 24/7</h6>
                    <p>Dedicated support</p>
                </div>
            </div>
            <div className="col-lg-3 col-md-4 col-sm-6">
                <div className="services__item">
                    <i className="fa fa-headphones"></i>
                    <h6>Payment Secure</h6>
                    <p>100% secure payment</p>
                </div>
            </div>
        </div>
    </div>
</section>
{/* Services Section End */}

{/* Instagram Begin */}
<div className="instagram">
    <div className="container-fluid">
        <div className="row">
            <div className="col-lg-2 col-md-4 col-sm-4 p-0">
                <div className="instagram__item set-bg" style={{backgroundImage: "url('img/instagram/insta-1.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="instagram__text">
                        <i className="fa fa-instagram"></i>
                        <a href="#">@ ashion_shop</a>
                    </div>
                </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-4 p-0">
                <div className="instagram__item set-bg" style={{backgroundImage: "url('img/instagram/insta-2.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="instagram__text">
                        <i className="fa fa-instagram"></i>
                        <a href="#">@ ashion_shop</a>
                    </div>
                </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-4 p-0">
                <div className="instagram__item set-bg" style={{backgroundImage: "url('img/instagram/insta-3.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="instagram__text">
                        <i className="fa fa-instagram"></i>
                        <a href="#">@ ashion_shop</a>
                    </div>
                </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-4 p-0">
                <div className="instagram__item set-bg" style={{backgroundImage: "url('img/instagram/insta-4.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="instagram__text">
                        <i className="fa fa-instagram"></i>
                        <a href="#">@ ashion_shop</a>
                    </div>
                </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-4 p-0">
                <div className="instagram__item set-bg" style={{backgroundImage: "url('img/instagram/insta-5.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="instagram__text">
                        <i className="fa fa-instagram"></i>
                        <a href="#">@ ashion_shop</a>
                    </div>
                </div>
            </div>
            <div className="col-lg-2 col-md-4 col-sm-4 p-0">
                <div className="instagram__item set-bg" style={{backgroundImage: "url('img/instagram/insta-6.jpg')" ,  backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center"}}>
                    <div className="instagram__text">
                        <i className="fa fa-instagram"></i>
                        <a href="#">@ ashion_shop</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
{/* Instagram End */}


		</>
	)
}
export default Home
