import { Input } from "../components/Input";
import Button from "../components/Button";
import { useRef } from "react";
import axios from "axios"
import { BACKEND_URL } from "../config";
export function Signup(){
    const usernameRef = useRef<HTMLInputElement>();
    const passwordRef = useRef<HTMLInputElement>();

    async function signup(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        await axios.post(BACKEND_URL + "/api/v1/signup",{
                username,
                password
        })
        alert("On Boarded!")
    }


    return <div className="h-screen w-screen bg-gray-300 flex justify-center items-center">
        <div className="bg-white rounded-xl  min-w-48 p-8">
            <Input reference={usernameRef} placeholder="Username"/>
            <Input reference={passwordRef} placeholder="Password"/>
                <div className="pt-4 ">

            <Button onClick={signup} variant="primary" text="Sign Up" fullWidth={true} loading={false} />
                </div>
        </div>

    </div>
}