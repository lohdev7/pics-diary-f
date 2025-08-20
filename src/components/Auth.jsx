import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import axios from "axios";
import { BACKEND_URL } from "../config";
export const Auth = ({ type }) => {
    const navigate=useNavigate();
    const [postInputs, setPostInputs] =useState({
        username:"",
        email:"",
        password:""

    });
  async function sendRequest() {
  try {
    const endpoint = `${BACKEND_URL}/api/auth/${type === "signup" ? "signup" : "signin"}`;
    const response = await axios.post(endpoint, postInputs);

    if (type === "signin") {
      const jwt = response.data;
      const pureToken = jwt.startsWith("Bearer ") ? jwt.split(" ")[1] : jwt;
      localStorage.setItem("token", pureToken);

      
     const username = postInputs.username;

    
      navigate("/dashboard", { state: { username } });

    } else {
      navigate("/signin");
    }
  } catch (e) {
    console.error(e);
    alert(e.response?.data?.error || "Authentication failed");
  }
}


  return (
    <div className="h-screen flex justify-center flex-col">
        <div className="flex justify-center">
            <div >
                <div className="px-10">
                    <div className="text-3xl font-extrabold"> 
                        Create an account
                  </div>
                   <div className="text-slate-400">
    {type === "signup" ? (
      <>
        Already have an account?
        <Link className="pl-2 underline" to="/signin">
          Login
        </Link>
      </>
    ) : (
      <>
        Don’t have an account?
        <Link className="pl-2 underline" to="/signup">
          Sign up
        </Link>
      </>
    )}
  </div>
                </div>
                 
                  
                  <div  className="pt-4"> 
                  <LabelledInput label="username" placeholder="Lohitha..." id="username"onChange={(e)=>{
                setPostInputs({
                    ...postInputs,
                    username:e.target.value
                })
            }}>

            </LabelledInput>

            {type === "signup" && (
               <LabelledInput label="Email" placeholder="loh07@gmail.com" id="email" onChange={(e) =>
      setPostInputs({ ...postInputs, email: e.target.value })
    }
  />
)}

            <LabelledInput label="password"  type={"password"} placeholder="l!@****" id="password" onChange={(e)=>{
                setPostInputs({
                    ...postInputs,
                    password:e.target.value
                })
            }}>

            </LabelledInput>
            <button onClick={sendRequest} type="button" className="text-white bg-gray-800 w-full  hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 mt-6 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700 ">{type== "signup"? "Sign up":"Sign in"}</button>

            </div>
            </div>
            
           
        </div>
      
    </div>
  );
};

function LabelledInput({label,placeholder,onChange,value,type,id}){
    return <div>


            <label  className="block mb-2 text-sm font-semibold text-black text-bold pt-2" >{label}</label>
            <input type={type || "text"} id={id} className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder={placeholder}  onChange={onChange}required />
        </div>
    
}