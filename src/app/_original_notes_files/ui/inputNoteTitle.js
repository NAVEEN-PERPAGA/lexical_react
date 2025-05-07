import { updateFoldersAndFiles } from "../actions"

export default function InputNote({ title, user, folders, setFolders, folderIndex, fileId, isNewNote, isEmptyFolder }) {
    const handleChange = async (e) => {
        const fileIndex = folders[folderIndex].files.findIndex((file) => file.id === fileId)
        folders[folderIndex].files[fileIndex].name = e.target.value
        setFolders([...folders])
        await updateFoldersAndFiles(user, folders)
    }
    return (
        <div className='p-4'>
            <input
                placeholder="New Note Title..."
                className='bg-inherit text-2xl font-bold w-full flex text-center outline-none'
                defaultValue={title}
                onChange={handleChange}
            />
        </div>
    )
}