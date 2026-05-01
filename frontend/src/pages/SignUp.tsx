import { Input } from "../components/Input"
import { Button } from "../components/Button"
import { useRef } from "react"
import axios from "axios";
import { BACKEND_URL } from "../config";
import { useNavigate } from "react-router-dom";
export function Signup() {

  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  
  const navigate = useNavigate();

  async function signup() {
  try {
    const username = usernameRef.current?.value;
    const password = passwordRef.current?.value;

    const response = await axios.post(
      BACKEND_URL + "/api/v1/signup",
      {
        username,
        password
      }
    );

    navigate("/signin")

    // alert("You have signed up!");

    console.log(response.data);

  } catch (error) {
    console.log(error);
    alert("Signup failed");
  }
}

    return <div className="min-h-screen flex items-center justify-center bg-gray-200">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md flex flex-col gap-4">
        <h1 className="text-2xl font-bold text-center mb-6 text-purple-600">
          Sign Up
        </h1>

         <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <Input reference={usernameRef} placeholder="Enter Username"></Input>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <Input reference={passwordRef} placeholder="Enter password"></Input>
          </div>
        
        <div className="flex justify-center">
            <Button onClick={signup} variant="primary" text="Create Account"></Button>
        </div>
        
      </div>
    </div>
}