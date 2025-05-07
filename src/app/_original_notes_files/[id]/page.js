import Notes from "../notes";
import Header from '../../ui/common/header'
import { auth } from "../../../../auth";
import { getRoutes, getNote, updateCurrentPath } from "../actions";

export default async function Page({ params }) {
    const { user: { email } } = await auth() || { user: {} }
    const data = await getRoutes(email);
    const folders = data.folders
    const [folderIndex, fileId] = (await params).id.split('_')
    const { data: { note } } = await getNote(fileId) || { data: {} }
    await updateCurrentPath(email, `${folderIndex}_${fileId}`)
    let isNewNote = !folders[folderIndex].files.some(file => file.id === fileId)

    return (
        <div className='flex h-screen'>
            <Header visible={true}/>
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