import { useDispatch, useSelector } from "react-redux";
import ShimmerUI from '../Shimmer/ShimmerUI'
import { Link, useNavigate } from "react-router-dom";
import SearchForm from "../Searching/SearchForm";
import { logout as logoutFunction } from '../../redux/user/userSlide'
import useCartFunction from "../../utils/Cart";
function Header() {
	const categoryList = useSelector(state => state.category.categoryList)
	const dispatch = useDispatch()
	const ten = JSON.parse(localStorage.getItem('userLoginInfo'))?.username
	const navigate = useNavigate()
	const { logout, username } = useSelector(state => state.user)
	const { removeAllTheItem } = useCartFunction()

	//lúc đầu categoryList là [] (App chạy, ), nên phải kiểm trtra
	if (categoryList.length == 0) {
		return <ShimmerUI></ShimmerUI>
	}

	const firstFiveCategories = [];
	for (let i = 0; i < 5; i++) {
		firstFiveCategories.push(categoryList[i])
	}

	return (
		<>
		

			{/* Header Section Begin */}
			<header className="header">
				<div className="container-fluid">
					<div className="row">
						<div className="col-xl-3 col-lg-2 ">
							<div className="header__logo">
								<Link to='/' >
									<img src="img/logo.png" alt="" />
								</Link>
							</div>
						</div>
						<div className="col-xl-6 col-lg-7 ">
							<nav className="header__menu">
								<ul>
									{firstFiveCategories.map(item => (
										<li key={item.slug}>
											<Link to={'/category/' + item.slug} >{item.name}</Link>
										</li>
									))}
								</ul>
							</nav>
						</div>
						<div className="col-lg-3 ">
							<div className="header__right">
								<div className=" d-flex align-items-center justify-content-between ">
									<Link to='/cart' >
									<i className="fa-solid fa-cart-shopping text-dark"></i>
									</Link>
									{
										logout ? (
											<>
												<Link to='/login' className="text-dark" >Login/</Link>
												<Link to='/register' className="text-dark" >Register</Link>
											</>

										) : (
											<>
												<button
													className="btn btn-primary"
													onClick={() => {
														dispatch(logoutFunction())
														dispatch(removeAllTheItem())
														navigate('/')
													}}
												>Logout</button>
												<a disable>{username}</a>
											</>
										)
									}
									<SearchForm />
								</div>
							</div>
						</div>
					</div>
					<div className="canvas__open">
						<i className="fa fa-bars"></i>
					</div>
				</div>
			</header>
			{/* Header Section End */}
		</>
	)
}
export default Header;