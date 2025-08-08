import { useState } from "react";
import { fetchUser } from '../../redux/user/userSlide'
import { useDispatch, useSelector } from "react-redux";
import { fetchUserCart } from "../../redux/cart/cartSlide";
import { useNavigate } from "react-router-dom";
function Login() {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()
  
    const handleSubmit = async () => {
        
        //dang nhap, thêm unwrap để khi nào extraReducer chạy xong, tui lấy kết quả dùng luôn
        const kq = await dispatch(fetchUser({usernameInput: username, passwordInput: password})).unwrap()
        //get user cart nếu đăng nhập thành công
        
        if( kq && kq.accessToken){
            await dispatch(fetchUserCart(kq.id))
            //sau khi fetch cart mình cho merge cart tự động hiện tại và cart từ server về 
            
            navigate('/')

        }
        else{
            
        }
        
    }
    
    return (
        <>
            <div className="d-flex align-items-center justify-content-center vh-100">
                <div className="card shadow-lg p-4" style={{ width: "100%", maxWidth: "400px" }}>
                    <h3 className="text-center mb-4">Login</h3>
                    <form>
                        <div className="mb-3">
                            <label for="username" className="form-label">username </label>
                            <input
                                type="username"
                                className="form-control"
                                id="username"
                                placeholder="Enter username"
                                required
                                value={username}
                                onChange={(event) => {
                                    setUsername(event.target.value)
                                    
                                }}
                            />
                        </div>
                        <div className="mb-3">
                            <label for="password" className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                id="password"
                                placeholder="Enter password"
                                required
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value)
                                    
                                }}
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-danger w-100"
                            onClick={(event) => {
                                event.preventDefault()
                                
                                
                                handleSubmit()
                            }}
                        >Login</button>
                    </form>
                    <p className="text-center mt-3">
                        Don't have an account? <a href="register.html" className="text-danger">Register here</a>
                    </p>
                </div>
            </div>
        </>
    )
}
export default Login;

//nhạp usename va password ==> fetch api, api trả về jwt, lưu vào localStorage để mỗi lần request không cần phải đăng nhập lại
//hiển thị username trên navbar bằng redux
//hợp nhất giỏ hàng trên dummy với giỏ hàng hiện tại
//chức năng logout
