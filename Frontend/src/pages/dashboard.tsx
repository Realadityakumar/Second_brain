import { useState } from "react";
import Button from "../components/Button";
import "../App.css";
import { PlusIcon } from "../icons/PlusIcon";
import { ShareIcon } from "../icons/ShareIcon";
import { Card } from "../components/Card";
import { CreateContentModal } from "../components/CreateContentModal";
import { Sidebar } from "../components/Sidebar";
import { useContent } from "../hooks/useContent";
function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const content = useContent();
  return (
    <>
      <Sidebar/>
      <CreateContentModal open={modalOpen} onClose={()=>{
        setModalOpen(false);
      }}/>
      <div className="ml-72 pl-4 bg-gray-100 min-h-screen">
        <div className="flex justify-end ">
          <Button onClick={()=>setModalOpen(true)}
            variant="primary"
            text="Add Content"
            startIcon={<PlusIcon />}
          />
          <Button
            variant="secondary"
            text="Share Brain"
            startIcon={<ShareIcon />}
          />
        </div>
        <div className="flex gap-2 items-start">
          {content.map(({link,type,title}) => <Card
            type={type}
            link={link}
            title={title}
          />)}

        </div>
      </div>
    </>
  );
}

export default Dashboard;
