import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import ShimmerUI from "../Shimmer/ShimmerUI";
import useCartFunction from "../../utils/Cart";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
function ProductDetail() {
    const { slug } = useParams()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const { addToCart } = useCartFunction()
    const handleAddToCart = () => {
        addToCart({ id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, stock: product.stock, quantity: 1 });
        // Display the toast notification
        Swal.fire({
            toast: true,
            position: 'bottom-right',
            icon: 'success',
            title: `${product.title} has been added to your cart!`,
            showConfirmButton: false,
            timer: 1500,
            background: '#28a745', // Green background for success
            color: '#fff', // White text color
            timerProgressBar: true,
        });
    }


    const matchx = slug.match(/-(\d+)$/);
    let id = -1;
    if (matchx) {
        id = matchx[1];

    } else {

        return redirect('/error')
    }
    //gọi api
    //nếu đang tải thì shimmer
    //tải xong thì hiện thị chi tiết sản phẩm
    useEffect(() => {
        setError(false)
        fetchProductByID(id)
    }, [id])

    async function fetchProductByID(id) {
        try {
            const data = await fetch('https://dummyjson.com/products/' + id)
            const ketqua = await data.json() //data.json là async function
            setProduct(ketqua)
        }
        catch (error) {
            setError(true)
        }
        finally {
            setLoading(false)
        }
    }
    //nếu đang tải 
    if (loading) {
        return <ShimmerUI></ShimmerUI>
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
                                <Link to='/'><i className="fa fa-home"></i> Home</Link>
                                <Link to={`/category/${product.category}`}> {product.category} </Link>
                                <span>{product.title}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* Breadcrumb End */}

            {/* Product Details Section Begin */}
            <section className="product-details spad">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="product__details__pic">
                                <div className="product__details__pic__left product__thumb nice-scroll">
                                    {product.images.map((item, index) => {
                                        return (
                                            <a className="pt active" href={`product-${index}`}>
                                                <img src={product.images[index]} alt="" />
                                            </a>
                                        )
                                    })}


                                </div>
                                <div className="product__details__slider__content">
                                    <div>


                                        <img

                                            src={product.images[0]} alt="" />


                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="product__details__text">
                                <h3>{product.title} <span>Brand: {product.brand}</span></h3>
                                <div className="rating">
                                    <i className="fa fa-star"></i>
                                    <i className="fa fa-star"></i>
                                    <i className="fa fa-star"></i>
                                    <i className="fa fa-star"></i>
                                    <i className="fa fa-star"></i>
                                    <span>{product.rating}</span>
                                </div>
                                <div className="product__details__price">$ {product.price} <span>$ {parseInt(product.price * 100 / (100 - product.discountPercentage))}</span></div>
                                <p>{product.description}</p>
                                <div className="product__details__button">


                                    <a
                                        onClick={handleAddToCart}

                                        className="cart-btn"><span className="icon_bag_alt"></span> Add to cart</a>
                                    <ul>
                                        <li><a href="#"><span className="icon_heart_alt"></span></a></li>
                                        <li><a href="#"><span className="icon_adjust-horiz"></span></a></li>
                                    </ul>
                                </div>
                                <div className="product__details__widget">
                                    <ul>
                                        <li>
                                            <span>Availability:</span>

                                            <label for="stockin">
                                                {(product.stock > 6) ? `In Stock` : `Out of Stock`}
                                                <input type="checkbox" id="stockin" />
                                                <span className="checkmark"></span>
                                            </label>

                                        </li>
                                        <li>
                                            <span>Available color:</span>
                                            <div className="color__checkbox">
                                                <label for="red">
                                                    <input type="radio" name="color__radio" id="red" checked />
                                                    <span className="checkmark"></span>
                                                </label>
                                                <label for="black">
                                                    <input type="radio" name="color__radio" id="black" />
                                                    <span className="checkmark black-bg"></span>
                                                </label>
                                                <label for="grey">
                                                    <input type="radio" name="color__radio" id="grey" />
                                                    <span className="checkmark grey-bg"></span>
                                                </label>
                                            </div>
                                        </li>
                                        <li>
                                            <span>Available size:</span>
                                            <div className="size__btn">
                                                <label for="xs-btn" className="active">
                                                    <input type="radio" id="xs-btn" />
                                                    xs
                                                </label>
                                                <label for="s-btn">
                                                    <input type="radio" id="s-btn" />
                                                    s
                                                </label>
                                                <label for="m-btn">
                                                    <input type="radio" id="m-btn" />
                                                    m
                                                </label>
                                                <label for="l-btn">
                                                    <input type="radio" id="l-btn" />
                                                    l
                                                </label>
                                            </div>
                                        </li>
                                        <li>
                                            <span>Promotions:</span>
                                            <p>Free shipping</p>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-12">
                            <div className="product__details__tab">
                                <ul className="nav nav-tabs" role="tablist">
                                    <li className="nav-item">
                                        <a className="nav-link active" data-toggle="tab" href="#tabs-1" role="tab">Description</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" data-toggle="tab" href="#tabs-2" role="tab">Specification</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" data-toggle="tab" href="#tabs-3" role="tab">Reviews ( 2 )</a>
                                    </li>
                                </ul>
                                <div className="tab-content">
                                    <div className="tab-pane active" id="tabs-1" role="tabpanel">
                                        <h6>Description</h6>
                                        <p>{product.description}</p>
                                    </div>
                                    <div className="tab-pane" id="tabs-2" role="tabpanel">
                                        <h6>Specification</h6>
                                        <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut loret fugit, sed
                                            quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt loret.
                                            Neque porro lorem quisquam est, qui dolorem ipsum quia dolor si. Nemo enim ipsam
                                            voluptatem quia voluptas sit aspernatur aut odit aut loret fugit, sed quia ipsu
                                            consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Nulla
                                            consequat massa quis enim.</p>
                                        <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget
                                            dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes,
                                            nascetur ridiculus mus. Donec quam felis, ultricies nec, pellentesque eu, pretium
                                            quis, sem.</p>
                                    </div>
                                    <div className="tab-pane" id="tabs-3" role="tabpanel">
                                        <h6>Reviews ( {product.reviews.length} )</h6>
                                        {product.reviews.map(item => {
                                            return (
                                                <>
                                                    <p>rating: {item.rating} : {item.comment}</p>
                                                </>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="related__title">
                                <h5>RELATED PRODUCTS</h5>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="product__item">
                                <div className="product__item__pic set-bg" style={{ backgroundImage: "url('img/product/related/rp-1.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center" }}>
                                    <div className="label new">New</div>
                                    <ul className="product__hover">
                                        <li><a href="img/product/related/rp-1.jpg" className="image-popup"><span className="arrow_expand"></span></a></li>
                                        <li><a href="#"><span className="icon_heart_alt"></span></a></li>
                                        <li><a href="#"><span className="icon_bag_alt"></span></a></li>
                                    </ul>
                                </div>
                                <div className="product__item__text">
                                    <h6><a href="#">Buttons tweed blazer</a></h6>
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
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="product__item">
                                <div className="product__item__pic set-bg" style={{ backgroundImage: "url('img/product/related/rp-2.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center" }}>
                                    <ul className="product__hover">
                                        <li><a href="img/product/related/rp-2.jpg" className="image-popup"><span className="arrow_expand"></span></a></li>
                                        <li><a href="#"><span className="icon_heart_alt"></span></a></li>
                                        <li><a href="#"><span className="icon_bag_alt"></span></a></li>
                                    </ul>
                                </div>
                                <div className="product__item__text">
                                    <h6><a href="#">Flowy striped skirt</a></h6>
                                    <div className="rating">
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                        <i className="fa fa-star"></i>
                                    </div>
                                    <div className="product__price">$ 49.0</div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="product__item">
                                <div className="product__item__pic set-bg" style={{ backgroundImage: "url('img/product/related/rp-3.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center" }}>
                                    <div className="label stockout">out of stock</div>
                                    <ul className="product__hover">
                                        <li><a href="img/product/related/rp-3.jpg" className="image-popup"><span className="arrow_expand"></span></a></li>
                                        <li><a href="#"><span className="icon_heart_alt"></span></a></li>
                                        <li><a href="#"><span className="icon_bag_alt"></span></a></li>
                                    </ul>
                                </div>
                                <div className="product__item__text">
                                    <h6><a href="#">Cotton T-Shirt</a></h6>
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
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="product__item">
                                <div className="product__item__pic set-bg" style={{ backgroundImage: "url('img/product/related/rp-4.jpg')", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center" }}>
                                    <ul className="product__hover">
                                        <li><a href="img/product/related/rp-4.jpg" className="image-popup"><span className="arrow_expand"></span></a></li>
                                        <li><a href="#"><span className="icon_heart_alt"></span></a></li>
                                        <li><a href="#"><span className="icon_bag_alt"></span></a></li>
                                    </ul>
                                </div>
                                <div className="product__item__text">
                                    <h6><a href="#">Slim striped pocket shirt</a></h6>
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
            </section>
            {/* Product Details Section End */}
        </>

    )
}

export default ProductDetail;