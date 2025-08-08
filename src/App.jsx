import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Cart from './Pages/Cart/Cart'
import Category from './Pages/Category/Category'
import Error from './Pages/Error/Error'
import Home from './Pages/Home/Home'
import ProductDetail from './Pages/ProductDetail/ProductDetail'
import Login from './Pages/Login/Login'
import Register from './Pages/Register/Register'
import Layout from './Pages/Layout/Layout'
import { useEffect, useState } from 'react'
import ShimmerUI from './Pages/Shimmer/ShimmerUI'
import { useDispatch, useSelector } from 'react-redux'
import { fetchCategory } from './redux/category/categorySlide'
import SearchResult from './Pages/Searching/SearchResult'

function App() {
  //trỏ vào state của category, lấy ra categoryList, loading, error
  const {categoryList, loading, error} = useSelector(state=>state.category)
  const dispatch = useDispatch();
  useEffect(() => {
    //tạo async action objet và emit object này luôn
    dispatch(fetchCategory())
  }, [])

  //nếu tải dữ liệu thất bại thì báo lỗi
  if (error) {
    return <Error />
  }
  //nếu đang tải thì hiện vòng tròn chờ đợi
  if(loading){
    return <ShimmerUI></ShimmerUI>
  }
  //nếu dữ liệu tải về thành công thì truyền vào header 
  const router = createBrowserRouter([{
    path: "/",
    element: <Layout />,
    // errorElement: <Error />, dùng error ở đây thì ko tái sử dụng đượclayout cho error 
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/:slug", //bắt buộc dúng thứ tự nếu không sẽ nhảy vào category 
        element: <ProductDetail />,
      },
      {
        path: "/category/:category", //  bắt buộc đúng thứ tự
        element: <Category />,
      },
      {
        path: "/cart",
        element: <Cart />,
      },
      
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: '/search',
        element: <SearchResult />
      },
      {
        path: "/*",
        element: <Error />
      }
    ]
  }
    //,
    // {
    //   path: "/admin",
    //   element: <LayoutAdmin />,
    //   errorElement: <Error />,
    //   children: [
    //     {
    //       index: true,
    //       element: <HomeOfAdmin />
    //     }
    //   ]
    // }

  ])
  
  //nếu tải dữ liệu thành công thì hiển thị
  return (
    <RouterProvider router={router}>
    </RouterProvider>
  )
}

export default App
