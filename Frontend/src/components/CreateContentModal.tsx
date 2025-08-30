import { useRef, useState } from "react";
import Button from "./Button";
import { CrossIcon } from "../icons/CrossIcon";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";
//@ts-ignore
enum ContentType {
  Youtube = "Youtube",
  Twitter = "Twitter",
}

export function CreateContentModal({ open, onClose }) {
  const titleRef = useRef<HTMLInputElement>();
  const linkRef = useRef<HTMLInputElement>();
  const [type, setType] = useState(ContentType.Youtube);

  async function addContent() {
    const title = titleRef.current?.value;
    const link = linkRef.current?.value;
    await axios.post(`${BACKEND_URL}/api/v1/content`,{
      link,
      title,
      type
    },{
      headers:{
        "Authorization": localStorage.getItem("token")
      }
    })
    onClose;
    
  }
  return (
    <div>
      {open && (
        <div className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-60 flex justify-center">
          <div className="flex flex-col justify-center ">
            <span className="bg-white opacity-100 p-4 rounded ">
              <div
                className="flex justify-end cursor-pointer"
                onClick={onClose}
              >
                <CrossIcon />
              </div>
              <div>
                <Input placeholder={"Title"} reference={titleRef} />
                <Input placeholder={"Link"} reference={linkRef} />
              </div>
              <div className="flex justify-center mb-2">
                <Button
                  text="Youtube"
                  onClick={() => {
                    setType(ContentType.Youtube);
                  }}
                  variant={
                    type === ContentType.Youtube ? "primary" : "secondary"
                  }
                />
                <Button
                  onClick={()=>{
                    setType(ContentType.Twitter)
                  }}
                  text="Twitter"
                  variant={
                    type === ContentType.Twitter ? "primary" : "secondary"
                  }
                />
              </div>
              <div className="flex justify-center">
                <Button variant="primary" text="Submit" onClick={addContent}/>
              </div>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
