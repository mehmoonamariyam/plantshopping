import React, { useState } from 'react'
import './index.css'
import { Link } from 'react-router-dom';


const LoginPage = () => {
    const [formData , setFormdata] = useState({
       username:'',
       email:'',
       password:'',
       rpassword:''
    });

const [errorMessage , setErrorMessage] = useState();

    const handleChange=(e)=>{
        const {name, value} = e.target;
        setFormdata({
            ...formData,
            [name]:value
        })
    }

const handleSubmit = (e) => {
  e.preventDefault();
   try {
            if (!formData?.username?.trim()) {
                setErrorMessage('*Please enter your username.');
                return;
            }
            if (!formData?.email?.trim()) {
               setErrorMessage('*Please enter your email.');
                return;  
            }
            if (!formData?.password?.trim()) {
               setErrorMessage('*Please enter the correct password.');
                return;  
            }
            setErrorMessage('');
        } catch (error) {
             console.log(error)
        }

}

  return (
    <div className='container mx-auto'>
        <div className="row">
  <form action="/action_page.php" onSubmit={handleSubmit}>
           {errorMessage && (
                  <div className="alert alert-danger text-center" role='alert'>
                  {errorMessage}
                </div>
              )}
     <div className="form-group mb-2">
      <label for="name">Username</label>
      <input type="text" className="form-control" name="username"
      onChange={handleChange}/>
    </div>
    <div className="form-group mb-2">
      <label for="email">Email</label>
      <input type="text" className="form-control" name="email"
      onChange={handleChange}/>
    </div>
         <div className="form-group mb-2">
      <label for="password">Password</label>
      <input type="password" className="form-control" name="password"
      onChange={handleChange}/>
    </div>
    <div className="form-check mt-2 mb-2">
  <input className="form-check-input" type="checkbox" value="" id="checkDefault" name="rpassword"
        onChange={handleChange}/>
  <label className="form-check-label" for="checkDefault">
    Remember my password
  </label>
</div>



      <button type="reset" className="btn mx-5">Reset</button>
      <Link to="/sidebar"><button type="submit" className="btn mx-5" style={{float:"right", marginRight:"110px"}}>Log In</button></Link>
      <div className='mt-3' style={{display:"flex", gap:"50px"}}>
      <p style={{marginLeft:"120px"}}>Already have an account?</p>
      <p style={{textDecoration:"underline", color:"blue" , cursor:"pointer"}}>Sign Up</p>
      </div>
     </form>
        </div>
    </div>
  )
}

export default LoginPage