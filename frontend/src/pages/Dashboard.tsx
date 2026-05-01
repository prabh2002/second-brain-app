import { Button } from "../components/Button"
import { Card } from "../components/Card"
import { PlusIcon } from "../icons/PlusIcon"
import { ShareIcon } from "../icons/ShareIcon"
import { CreateContentModal } from "../components/CreateContentModal"
import { useEffect, useState } from "react"
import { Sidebar } from "../components/Sidebar"
import { useContent } from "../hooks/useContent"


export function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false);
  const {contents, refresh} = useContent();

  useEffect(() => {
    refresh();
  }, [modalOpen])

  return (
    <div>
      <Sidebar></Sidebar>
      <div className="p-4 ml-64 min-h-screen bg-grey-200">
      <CreateContentModal open={modalOpen} onClose={() => {
        setModalOpen(false)
      }}></CreateContentModal>

      <div className="flex justify-end gap-4">
        <Button onClick={() => {
          setModalOpen(true)
        }} variant="primary" text="Add Content" startIcon={<PlusIcon />}></Button>
        <Button variant="secondary" text="Share Brain" startIcon={<ShareIcon />}></Button>
      </div>
      
      <div className="flex mt-6 gap-8 flex-wrap">
        {contents.map(({ _id, type, link, title }) => (
  <Card
    key={_id}
    id={_id}
    type={type}
    link={link}
    title={title}
  />
))}
      </div>
      </div>
    </div>
  )
}


