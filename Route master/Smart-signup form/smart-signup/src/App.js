import React, { useState } from "react";
export default function SignupForm(){
  const [form,setForm]=useState({email:"",password:""});
  const [errors,setErrors]=useState({});
const validate=()=>{
  let newErrors={};
  if(!form.email.includes("@")){
    newErrors.email="Invalid email address";
  }
  if(form.password.length<6){
    newErrors.password="Password must be at least 6 characters";
  }else if(!/[A-Z]/.test(form.password)){
    newErrors.password="Password must contain at least one uppercase letter";
  }else if(!/[0-9]/.test(form.password)){
    newErrors.password="Password must contain at least one number";
  }
  return newErrors;
};
const handleSubmit=(e)=>{
  e.preventDefault();
  const validationErrors=validate();
  if(Object.keys(validationErrors).length===0){
    alert("Signup successful!");
  }else{
    setErrors(validationErrors);
  }
};
return(
  <div className="p-4 max-w-md mx-auto">
    <h2 className="text-2xl font-bold mb-4">Signup Form</h2>
    <form onSubmit={handleSubmit}>
     <div className="mb-4">
      <label>Email: </label><br />
      <input 
      type="text"
      value={form.email}
      onChange={(e)=>setForm({...form,email:e.target.value})}
      
      />
      {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
    </div>
    <div className="mb-4">
      <label>Password: </label><br />
      <input 
      type="password"
      value={form.password}
      onChange={(e)=>setForm({...form,password:e.target.value})}
      
      />
      {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
    </div>
    <button type="submit" >Signup</button>
    </form>
  </div>
);
} 