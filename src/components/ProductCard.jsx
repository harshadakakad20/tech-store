import { useEffect,useState } from "react";
import "./ProductCard.css";

function ProductCard({ title, price, imageUrl,description,turnoffDiscount}) {

  const [quantity, setQuantity] = useState(1);
const[totalPrice,setTotalPrice] = useState(price);
const[discount,setDiscount] = useState(0);
    
useEffect(() => {
   
    setTotalPrice(price * quantity);
  }, [quantity, price]);

  useEffect(() => {
    if(turnoffDiscount){
      return;
    }

if(totalPrice > 500){
  setDiscount((totalPrice/100)*5);
}else{
  setDiscount(0);
}
  },[totalPrice,turnoffDiscount]);
return (
    <div className="product-card">
     {discount > 0 ?<span className="discount-badge">{discount > 0 ? "5% OFF" : null} </span>:null}
      <img src={imageUrl} alt={title} className="product-image" />

      <h2 className="product-title">{title}</h2>

      <p className="product-description">{description}</p>

      <p className="product-price">₹ {price}</p>

      <div>

        <button onClick={() => {
        setQuantity(quantity - 1);

          }}
          >-
          </button>
        
<span>{quantity}</span>

<button onClick={() => {
        setQuantity(quantity + 1);

          }}
          >+</button>
        
      </div>
      <p> Total Price: ₹ {discount > 0 ?<del>₹ {totalPrice}</del>:null}₹ {totalPrice - 
      discount}
      </p>

    </div>
  );
}

export default ProductCard;