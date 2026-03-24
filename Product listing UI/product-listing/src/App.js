import React, { useState, useEffect } from 'react';
const productData=[
  {id:1,name:"iPhone 14",category:"Electronics",price:800},
  {id:2,name:"T-shirt",category:"Clothing",price:20},
  {id:3,name:"Laptop",category:"Electronics",price:1200},
  {id:4,name:"Jeans",category:"Clothing",price:40},
  {id:5,name:"Shoes",category:"Footwear",price:60},
];
function App() {
  const[search,setSearch]=useState("");
  const[category,setCategory]=useState("All");

  const filteredProducts=productData.filter((product)=>{
    return(
      (category==="All" || product.category===category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  });
  return (
    <div stle={{padding:"20px"}}>
      <h2>Product Listing</h2>

      {/*Search */}
      <input 
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        style={{padding:"10px",width:"200px",marginBottom:"20px"}}
      />
      {/*Filter */}
      <select onChange={(e)=>setCategory(e.target.value)}>
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Footwear">Footwear</option>    
      </select>
      {/*Product List */}
      <div style={{display:"flex",flexWrap:"wrap",gap:"20px",marginTop:"20px"}}>
        {filteredProducts.map((product)=>(
          <div 
          key={product.id} 
          style={{border:"1px solid #ccc",
          padding:"10px",
          width:"200px",
          borderRadius:"5px",
          }}
          >

            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ${product.price}</p>
          </div>
        ))}
      </div>
    </div>  
    );
  }
  export default App;
