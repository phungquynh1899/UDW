import { useDispatch } from 'react-redux';
import { addItem, removeItem, increaseQuantity, decreaseQuantity, updateCart, removeAllTheItemInTheCart } from '../redux/cart/cartSlide';

//tên hooks bắt đầu bằng use
const useCartFunction = () => {
    //gọi các hooks có sẵn ở trên cùng 
    const dispatch = useDispatch(); 
    //hàm mà mình muốn viết được bọc trong 1 hàm ABC
    const addToCart = (product) => {
        dispatch(addItem(product));
    };
    const removeFromCart = (product) => {
        dispatch(removeItem(product));
    };
    const increase = (product) => {
        dispatch(increaseQuantity(product));
    };
    const decrease = (product) => {
        dispatch(decreaseQuantity(product));
    };
    const update = (product) => {
        dispatch(updateCart(product));
    };
    const removeAllTheItem = () => {
        dispatch(removeAllTheItemInTheCart())
    }
    //trả về hàm ABC đó để khi const { addToCart } =  useAddToCart ()
    return { addToCart, removeFromCart, increase, decrease, update, removeAllTheItem }; 
};

export default useCartFunction;
