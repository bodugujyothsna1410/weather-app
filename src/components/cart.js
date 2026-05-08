
import React , {useState} from 'react';

function Cart () {
    const[cart, setCart] = useState([]);

    const products = [
        {name:"Laptop", price:50000},
        {name:"Phone", price:25000},
        {name:"bluetooth", price:2000},
        {name:"smartwatch", price:1000},
        {name:"headset", price:2500}
    ];

    const addItem = ((product)=> {
        setCart([...cart, product]);

    })

    const removeItem = (index) => {
        const newCart = cart.filter((item, i) => i !== index);
        setCart(newCart);
    }

    const UpdateItem = (index) => {
        const newCart = cart.map((item, i) => {
        if (i === index ){
            return{...item, price:item.price + 2000};
        }
        return item;
    });
        setCart(newCart);
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <div>
        <h2>Products List</h2>

        {products.map((product,index) => (
            <li key= {index}>
                {product.name}-₹{product.price}
                <button onClick={()=>addItem(product)} 
                style={{
                    marginLeft:"10px", 
                    width:"50px",    
                    color:"white",
                    backgroundColor:"green",
                    padding:"5px 10px",
                    borderRadius:"25px",
                }}>
                    Add</button>
                </li>
       ))}

       <h2> My Cart</h2>

       {cart.map((item,index)=>(
        <li key={index}>
            {item.name}-₹{item.price}
            <button onClick={()=> removeItem(index)} 
            style = {{
                marginLeft:"10px",
                color:"white",
                backgroundColor:"red",
                padding:"5px 10px",
                borderRadius:"25px",
                
                }}>
                Remove </button>

             <button onClick={()=> UpdateItem(index)} 
             style = {{
                marginLeft:"10px",
                color:"white",
                backgroundColor:"blue",
                padding:"5px 10px",
                borderRadius:"25px",
            }}> 
                Update</button>

        </li>
       ))}

       <h3>Total Amount: ₹{total}</h3>
     </div>
  )
}

export default Cart;
