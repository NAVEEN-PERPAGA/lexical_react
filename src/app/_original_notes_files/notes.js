"use client"

import { useEffect, useState } from 'react';
import Switcher from '../ui/common/Switcher';
import { updateNote } from './actions';
import { createEditor } from 'lexical';
import InputNote from './ui/inputNoteTitle';
import { POST } from '../utils/apiStructures'
// Lexical Components
import ToolbarPlugin from './lexical/plugins/toolbarPlugin';
import { nodes } from './lexical/nodes'
import { LexicalComposer } from '@lexical/react/LexicalComposer';
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin';
import { ContentEditable } from '@lexical/react/LexicalContentEditable';
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin';
import { LexicalErrorBoundary } from '@lexical/react/LexicalErrorBoundary';
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin';
import { ListPlugin } from '@lexical/react/LexicalListPlugin';
import { PlainTextPlugin } from '@lexical/react/LexicalPlainTextPlugin';
import { CheckListPlugin } from '@lexical/react/LexicalCheckListPlugin';
import { TablePlugin } from '@lexical/react/LexicalTablePlugin';

const theme = {
    // Theme styling goes here
}

function onError(error) {
    console.error(error);
}

export default function Notes({
    user,
    folders: currentFolders,
    folderIndex,
    fileId,
    note,
    isNewNote,
    isEmptyFolder
}) {
    const [editorState, setEditorState] = useState();
    const [folders, setFolders] = useState(currentFolders);

    const onChange = async (editorState) => {
        const editorStateJSON = editorState.toJSON();
        setEditorState(editorStateJSON)
        const editorJSONString = JSON.stringify(editorStateJSON)
        await updateNote(fileId, editorJSONString)
    }

    // console.log(11, JSON.parse(note))

    useEffect(() => {
        const getData = async () => {
            const data = await POST('notes/get', { id: fileId })
        }
        getData()
    }, [])

    const editor = createEditor({
        nodes: [...nodes]
    })
    const initialConfig = {
        editorState:
            note
                ?
                editor.parseEditorState(JSON.parse(note))
                :
                undefined
        ,
        namespace: 'MyEditor',
        nodes: [...nodes],
        theme,
        onError,
    };

    const currentNoteName = folders[folderIndex].files.find((file) => file.id === fileId)?.name

    return (
        <div className='w-full'>
            <Switcher
                user={user}
                folders={folders}
                setFolders={setFolders}
                files={folders[folderIndex]?.files}
                folderIndex={folderIndex}
                fileId={fileId}
                isNewNote={isNewNote}
                isEmptyFolder={isEmptyFolder}
            />
            <LexicalComposer initialConfig={initialConfig} >
                <div className='px-12'>
                    <ToolbarPlugin
                        user={user}
                        folders={folders}
                        setFolders={setFolders}
                        folderIndex={folderIndex}
                    />
                    {!isEmptyFolder && <InputNote title={currentNoteName} user={user} folders={folders} setFolders={setFolders} folderIndex={folderIndex} fileId={fileId} isNewNote={isNewNote} isEmptyFolder={isEmptyFolder} />}
                    <div className='relative outline-0'>
                        <RichTextPlugin
                            contentEditable={
                                <ContentEditable
                                    className='outline-0'
                                    placeholder={<div className='text-gray-500 absolute z-0 top-1 left-1'>Enter some text...</div>}
                                />
                            }
                            ErrorBoundary={LexicalErrorBoundary}
                            initialConfig={{
                                editorState: () => editor.parseEditorState(JSON.parse(note)),
                            }}
                        />
                    </div>
                    <OnChangePlugin onChange={onChange} />
                    <HistoryPlugin />
                    <ListPlugin />
                    <CheckListPlugin />
                    <TablePlugin />
                    <PlainTextPlugin />
                </div>
            </LexicalComposer>
        </div>
    );
}