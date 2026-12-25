import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../services/AuthService";

function Login() 
{
    const [user, setUser] = useState({username:"", password:""});
    const [error,setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e)=>{
        e.preventDefault();
        AuthService.login(user).then(res=>{
            if(res.data == true)
            {
                localStorage.setItem("logged",true);
                navigate("/");
            }
            else
            {
                setError("Invalid UserName or Password");
            }
        })
    }

  return (
    <div className='container mt-5 pt-2'>
        <div className="card w-50 p-5 offset-3">
            <h3 className="text-center"> Login </h3>

            <label>UserName:</label>
            <input type="text" name="username" autoComplete="off" className="form-control"
            value={user.username}
            onChange={(e)=> setUser({...user, username: e.target.value})}/>

            <label>Password:</label>
            <input type="password" name="password" className="form-control"
            value={user.password}
            onChange={(e)=> setUser({...user, password: e.target.value})}/>

            {error  && <small className="text-center text-danger">{error}</small>}


            <button className="btn btn-primary mt-3 w-100" onClick={handleLogin}> submit </button>

        </div>
    </div>
  )
}
export default Login

