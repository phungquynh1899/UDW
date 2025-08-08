import useCartFunction from '../../utils/Cart'
import { useState } from 'react'
import Swal from 'sweetalert2'
function CartItem({ valueOfItem }) {
    
    //lấy hàm từ cart util ra
    const { increase, decrease, removeFromCart, update } = useCartFunction()
    const item = valueOfItem
    //quản lý số lượng 
    const [quantity, setQuantity] = useState(item.quantity)
    const handleRemove = () => {
        Swal.fire({
          title: 'Are you sure?',
          text: `Do you really want to remove ${item.title} from your cart?`,
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes, remove it!',
          cancelButtonText: 'Cancel',
          customClass: {
            confirmButton: 'btn btn-danger',
            cancelButton: 'btn btn-secondary',
          },
        }).then((result) => {
          if (result.isConfirmed) {
            // If confirmed, call the removeFromCart function
            removeFromCart({
              id: item.id,
              title: item.title,
              price: item.price,
              thumbnail: item.thumbnail,
              stock: item.stock,
              quantity: 1, // or use `item.quantity` if you want to remove it based on the actual quantity
            });
    
            
          }
        });
      };
    return (
        <tr key={item.id}>
            <th scope="row">
                <div className="d-flex align-items-center">
                    <img src={item.thumbnail} className="img-fluid rounded-3"
                        style={{ width: "120px" }} />
                    <div className="flex-column ms-4">
                        <p className="mb-2" style={{ fontWeight: "700" }}>{item.title}</p>

                    </div>
                </div>
            </th>

            <td className="align-middle">
                <div className="d-flex flex-row">
                    <button className="btn btn-danger px-2" disabled={quantity === 1} 
                        onClick={() => {
                            //update trong store
                            
                            decrease({
                              id: item.id,
                              title: item.title,
                              price: item.price,
                              thumbnail: item.thumbnail,
                              stock: item.stock,
                              "quantity": quantity - 1
                            })
                            
                            //cập nhật ui
                            setQuantity(quantity-1)
                        }}
                    >
                       -
                    </button>

                    <input 
                 
                    key={item.id}
                    onChange={(event)=>{
                        let newQuantity = event.target.value
                        if(isNaN(newQuantity) || parseInt(newQuantity) < 1 ){
                            update({
                                id: item.id,
                                title: item.title,
                                price: item.price,
                                thumbnail: item.thumbnail,
                                stock: item.stock,
                                "quantity": 1
                              })
                            setQuantity(1)
                        }
                        else{
                            update({
                                id: item.id,
                                title: item.title,
                                price: item.price,
                                thumbnail: item.thumbnail,
                                stock: item.stock,
                                "quantity": newQuantity
                              })
                            setQuantity(newQuantity)
                        }                        
                    }}
                    id="form1" min="0" name="quantity" value={quantity} type="number"
                        className="form-control form-control-sm" style={{ width: "50px" }} />

                    <button className="btn btn-danger px-2"
                    
                            onClick={() => {
                                //update trong store
                                
                                increase({
                                  id: item.id,
                                  title: item.title,
                                  price: item.price,
                                  thumbnail: item.thumbnail,
                                  stock: item.stock,
                                  "quantity": quantity + 1
                                })
                               
                                //cập nhật ui
                                setQuantity(quantity+1)
                            }}
                        >
                        +
                    </button>
                </div>
            </td>
            <td className="align-middle">
                <p className="mb-0 text-danger text-bold" style={{ fontWeight: "700" }}>{item.price}</p>
            </td>
            <td className="align-middle text-dark">
                
            <i
          onClick={handleRemove}
          className="fa-regular fa-circle-xmark fa-2xl"
          style={{ cursor: 'pointer' }}
        ></i>
            </td>

        </tr>
    )
}

export default CartItem