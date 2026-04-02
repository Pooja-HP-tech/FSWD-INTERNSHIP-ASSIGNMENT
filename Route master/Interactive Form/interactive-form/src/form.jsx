import React,{useState} from 'react'
function Form() {
    const [formData,setFormData] = useState({
        name:"",
        email:"",
        password:""
    });
    const [errors,setErrors] = useState({});
    const [sucess,setSucess] = useState(" ");
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const validate = () =>{
        let newErrors = {};
        if(!formData.name){
            newErrors.name = "Name is required";
        }
        if(!formData.email){
            newErrors.email = "Email is required";
        }else if(!formData.email.includes("@")){
            newErrors.email = "Email is invalid";
        }
        if(!formData.password){
            newErrors.password = "Password is required";
        }else if(formData.password.length < 6){
            newErrors.password = "Password must be at least 6 characters";
         }
        return newErrors;
        };
    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);
        if(Object.keys(validationErrors).length === 0){
            setSucess("Form submitted successfully!");
        setFormData({
            name:"",
            email:"",
            password:""
        });
    }else{
        setSucess("");

    }
};
    return(
        <div style={{width:"300px",margin:"0 auto"}}>
            <h2>Registration Form</h2>
            {sucess && <p style={{color:"green"}}>{sucess}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <input
                        type="text"
                        name="name"
                        placeholder="enter Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                    <p style={{color:"red"}}>{errors.name}</p>
                </div>
                <div>
                    <input
                        type="email"
                        name="email"
                        placeholder="enter Email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                     <p style={{color:"red"}}>{errors.email}</p>
                </div>
                <div>
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    <p style={{color:"red"}}>{errors.password}</p>
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
export default Form;