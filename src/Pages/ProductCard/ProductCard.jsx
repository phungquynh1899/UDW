import { Link } from "react-router-dom";
import useCartFunction from '../../utils/Cart'
import createSlug from "../../utils/Slug";
import Swal from "sweetalert2";
function ProductCard({ item }) {
    const { addToCart } = useCartFunction()
    const slugForThisItem = createSlug(item.title)
    const handleAddToCart = () => {
        addToCart({
            id: item.id,
            title: item.title,
            price: item.price,
            thumbnail: item.thumbnail,
            stock: item.stock,
            quantity: 1,
        });

        // Display the toast notification
        Swal.fire({
            toast: true,
            position: 'bottom-right',
            icon: 'success',
            title: `${item.title} has been added to your cart!`,
            showConfirmButton: false,
            timer: 1500,
            background: '#28a745', // Green background for success
            color: '#fff', // White text color
            timerProgressBar: true,
        });
    };
    return (
        <>
            <div className="col-lg-3 col-md-4 col-sm-6 mix women" key={item.id}>
                <div className="product__item">
                    <div className="product__item__pic set-bg" style={{ backgroundImage: `url(${item.thumbnail})`, backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "top center" }}>
                        <div className="label new">New</div>
                        <ul className="product__hover">
                            <li><a href={item.thumbnail} className="image-popup"><span className="arrow_expand"></span></a></li>
                            <li>
                                <a

                                ><span className="icon_heart_alt"></span></a>
                            </li>
                            <li><a
                                onClick={handleAddToCart}
                            ><span className="icon_bag_alt"></span></a></li>
                        </ul>
                    </div>
                    <div className="product__item__text">
                        <h6><Link to={`/${slugForThisItem}-url-${item.id}`}>{item.title}</Link></h6>
                        <div className="rating">
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                            <i className="fa fa-star"></i>
                        </div>
                        <div className="product__price">$ {item.price}</div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default ProductCard