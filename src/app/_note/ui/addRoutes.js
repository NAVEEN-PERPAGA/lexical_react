import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { updateFoldersAndFiles } from '../actions'
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'next/navigation'

export function NewNotesFolderDialog({ folders, setFolders, user }) {
    const [open, setOpen] = useState(false)
    const router = useRouter()
    const handleSubmit = async (e) => {
        setOpen(false)
        const name = e.get("name")
        folders.unshift({ id: uuidv4(), name, files: [] })
        const newNote = { id: uuidv4(), name: 'New Note' }
        folders[0].files.unshift(newNote)
        setFolders([...folders])
        await updateFoldersAndFiles(user, folders)
        router.push(`/notes/${0}_${newNote.id}`)
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <button className='flex items-center hover:bg-gray-600 rounded-lg p-1'>
                    <Plus color={'white'} size={'1rem'} strokeWidth={'4px'} />
                    <p className='font-bold text-white text-sm'>Folder</p>
                </button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Add New Notes Folder</DialogTitle>
                    <DialogDescription></DialogDescription>
                </DialogHeader>
                <form action={handleSubmit} className='flex items-center gap-4'>
                    <Input
                        name="name"
                        placeholder="Enter Name..."
                    />
                    <Button variant="outline">
                        Add
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    )
}

// export function NewNotesDialog({ user, folders, setFolders, folderIndex }) {
//     const [open, setOpen] = useState(false)
//     const handleSubmit = async (e) => {
//         setOpen(false)
//         const name = e.get("name")
//         const newFile = { id: uuidv4(), name, note: '' }
//         folders[folderIndex].files.unshift(newFile)
//         setFolders([...folders])
//         await updateFoldersAndFiles(user, folders)
//         await addNote(newFile.id, name, newFile.note)
//     }
//     return (
//         <Dialog open={open} onOpenChange={setOpen}>
//             <DialogTrigger asChild>
//                 <button className='flex items-center gap-1 hover:bg-gray-600 rounded-lg p-1'>
//                     <Plus color={'white'} size={'1rem'} strokeWidth={'4px'} />
//                     <p className='font-bold text-white text-sm'>Note</p>
//                 </button>
//             </DialogTrigger>
//             <DialogContent>
//                 <DialogHeader>
//                     <DialogTitle>Add New Notes Folder</DialogTitle>
//                     <DialogDescription></DialogDescription>
//                 </DialogHeader>
//                 <form action={handleSubmit} className='flex items-center gap-4'>
//                     <Input
//                         name="name"
//                         placeholder="Enter Name..."
//                     />
//                     <Button variant="outline">
//                         Add
//                     </Button>
//                 </form>
//             </DialogContent>
//         </Dialog>
//     )
// }

export function AddNote({ user, folders, setFolders, folderIndex }) {
    const router = useRouter()
    const handleClick = () => {
        const newNoteId = uuidv4()
        router.push(`/notes/${folderIndex}_${newNoteId}`)
    }
    return (
        <Button
            className='flex items-center gap-0 hover:bg-gray-600 rounded-lg p-1 hover:cursor-pointer'
            onClick={handleClick}
        // disabled={true}
        >
            <Plus color={'white'} size={'1rem'} strokeWidth={'4px'} />
            <p className={`font-bold text-white text-sm`}>Note</p>
        </Button>
    )
}