
import { useRef, useState } from "react"
import { CrossIcon } from "../icons/CrossIcon"
import { Button } from "./Button"
import { Input } from "./Input"
import axios from "axios";
import { BACKEND_URL } from "../config";

enum ContenType {
    Youtube = "youtube",
    Twitter = "twitter",
    LinkedIn = "linkedin"
}

export function CreateContentModal({ open, onClose }) {

    const titleRef = useRef<HTMLInputElement>(null);
    const linkRef = useRef<HTMLInputElement>(null);
    const [type, setType] =useState(ContenType.Youtube)

    async function addContent() {
    try {
        const title = titleRef.current?.value;
        const link = linkRef.current?.value;

        await axios.post(
            `${BACKEND_URL}/api/v1/content`,
            {
                link,
                title,
                type
            },
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            }
        );

        onClose(); // closes modal

    } catch (error) {
        console.log(error);
        alert("Failed to add content");
    }
}

  return (
    <div>
      {open && (
        <div className="w-screen h-screen fixed top-0 left-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
          
          <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-6">
            
            {/* Close Button */}
            <div className="flex justify-end mb-4">
              <div
                className="cursor-pointer p-2 rounded-full hover:bg-gray-100 transition"
                onClick={onClose}
              >
                <CrossIcon></CrossIcon>
              </div>
            </div>

            {/* Heading */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-purple-600">
                Add New Content
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Save links and resources to your second brain
              </p>
            </div>

            {/* Inputs */}
            <div className="flex flex-col gap-4 mb-6">
              <Input reference={titleRef} placeholder={"Title"}></Input>
              <Input reference={linkRef} placeholder={"Link"}></Input>
            </div>


            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
              Content Type
            </label>
                <div className="flex flex-row justify-between mb-6">
                <Button text="Youtube" variant={type === ContenType.Youtube ? "primary" : "secondary"} onClick={() => setType(ContenType.Youtube)}></Button>
                <Button text="Twitter" variant={type === ContenType.Twitter ? "primary" : "secondary"} onClick={() => setType(ContenType.Twitter)}></Button>
                <Button text="LinkedIn" variant={type === ContenType.LinkedIn ? "primary" : "secondary"} onClick={() => setType(ContenType.LinkedIn)}></Button>
            </div>
            </div>

            {/* Button */}
            <div className="flex justify-center">
              <Button onClick={addContent} variant="primary" text="Submit"></Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}