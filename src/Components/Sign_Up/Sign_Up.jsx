import './Sign_Up.css';
const Sign_Up = () => {
    const register = async (e) => {
        e.preventDefault();
    };
  return (
    <div>
      
    <div className="container" style={{marginTop: "5%" }}> {/*<!-- Main container with margin-top -->*/}
        <div className="signup-grid"> {/*<!-- Grid layout for sign-up form -->*/}
            <div className="signup-text">{/* <!-- Title for the sign-up form -->*/}
                <h1>Sign Up</h1>
            </div>
            <div className="signup-text1" style={{textAlign: "left"}}>{/* <!-- Text for existing members to log in -->*/}
                Already a member? <span><a href="../Login/Login.html" style={{color: "#2190FF"}}> Login</a></span>
            </div>
            <div className="signup-form">{/* <!-- Form for user sign-up -->*/}
                <form onSubmit={register}> {/*<!-- Start of the form -->*/}

                    <div className="form-group"> {/*<!-- Form group for user's name -->*/}
                        <label htmlFor="name">Name</label>{/* <!-- Label for name input field -->*/}
                        <input type="text" name="name" id="name" required className="form-control" placeholder="Enter your name" aria-describedby="helpId" /> 
                    </div>

                    <div className="form-group"> 
                        <label htmlFor="phone">Phone</label> 
                        <input type="tel" name="phone" id="phone" required  pattern="[0-9]{10}" className="form-control" placeholder="Enter your phone number" aria-describedby="helpId" /> 
                    </div>

                    <div className="form-group"> 
                        <label htmlFor="email">Email</label> 
                        <input type="email" name="email" id="email" required className="form-control" placeholder="Enter your email" aria-describedby="helpId" />
                    </div>

                    <div className="form-group"> 
                        <label htmlFor="password">Password</label>
                        <input name="password" id="password" type='password' required className="form-control" placeholder="Enter your password" aria-describedby="helpId" /> 
                    </div>

                    <div className="btn-group"> {/*<!-- Button group for form submission and reset -->*/}
                        <button type="submit" className="btn btn-primary mb-2 mr-1 waves-effect waves-light">Submit</button>{/* <!-- Submit button -->*/}
                        <button type="reset" className="btn btn-danger mb-2 waves-effect waves-light">Reset</button>
                    </div>
                </form> 
            </div>
        </div>
    </div>

      
    </div>
  );
};

export default Sign_Up;