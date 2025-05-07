import Notes from "../notes";
import Header from '../ui/common/header'
import { auth } from "../../../auth";
import { getRoutes, getNote } from "./actions";

export default async function Page() {
    const { user: { email } } = await auth() || { user: {} }
    const data = await getRoutes(email);
    const folders = data.folders
    const [folderIndex, fileId] = data.current_path.split('_')
    const { data: { note } } = await getNote(fileId) || { data: {} }
    let isNewNote = !folders[folderIndex].files.some(file => file.id === fileId)

    return (
        <div className='flex h-screen'>
            <Header page='note' visible={true} />
            {email && folders
                &&
                <Notes
                    user={email}
                    folders={folders}
                    folderIndex={folderIndex}
                    fileId={fileId}
                    note={note}
                    isNewNote={isNewNote}
                />
            }
        </div>
    )
}