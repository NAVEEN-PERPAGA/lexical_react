import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { mergeRegister } from '@lexical/utils';
import {
    $getSelection,
    $isRangeSelection,
    CAN_REDO_COMMAND,
    CAN_UNDO_COMMAND,
    SELECTION_CHANGE_COMMAND,
} from 'lexical';
import { useCallback, useEffect, useRef, useState } from 'react';
// import { NewNotesFolderDialog, AddNote } from '../../ui/addRoutes';
import { CodeState, headingStates, listStates } from '../utils';
import ListButtons from '../formattingButtons/listButtons';
import TextButtons from '../formattingButtons/textButtons';
import HistoryButtons from '../formattingButtons/historyButtons';
import AlignmentButtons from '../formattingButtons/alignmentButtons';
import HeadingButtons from '../formattingButtons/headingButtons';
import CustomPluginButtons from '../formattingButtons/customPluginButtons';

const LowPriority = 1;

export default function ToolbarPlugin({ user, folders, setFolders, folderIndex }) {
    const [editor] = useLexicalComposerContext();
    const toolbarRef = useRef(null);
    const [canUndo, setCanUndo] = useState(false);
    const [canRedo, setCanRedo] = useState(false);
    const [isBold, setIsBold] = useState(false);
    const [isItalic, setIsItalic] = useState(false);
    const [isHeadings, setIsHeadings] = useState({
        h1: false,
        h2: false,
        h3: false,
        h4: false,
        h5: false,
        h6: false,
    })
    const [isList, setIsList] = useState({
        ol: false,
        ul: false
    })
    const [isUnderline, setIsUnderline] = useState(false);
    const [isStrikethrough, setIsStrikethrough] = useState(false);
    const [isCode, setIsCode] = useState(false)

    const $updateToolbar = useCallback(() => {
        const selection = $getSelection();
        if ($isRangeSelection(selection)) {
            // Update text format
            setIsBold(selection.hasFormat('bold'));
            setIsItalic(selection.hasFormat('italic'));
            setIsUnderline(selection.hasFormat('underline'));
            setIsStrikethrough(selection.hasFormat('strikethrough'));
            headingStates(selection, isHeadings, setIsHeadings)
            listStates(selection, isList, setIsList)
            CodeState(selection, isCode, setIsCode)
        }
    }, []);

    console.log(11, isList)

    useEffect(() => {
        return mergeRegister(
            editor.registerUpdateListener(({ editorState }) => {
                editorState.read(() => {
                    $updateToolbar();
                });
            }),
            editor.registerCommand(
                SELECTION_CHANGE_COMMAND,
                (_payload, _newEditor) => {
                    $updateToolbar();
                    return false;
                },
                LowPriority,
            ),
            editor.registerCommand(
                CAN_UNDO_COMMAND,
                (payload) => {
                    setCanUndo(payload);
                    return false;
                },
                LowPriority,
            ),
            editor.registerCommand(
                CAN_REDO_COMMAND,
                (payload) => {
                    setCanRedo(payload);
                    return false;
                },
                LowPriority,
            ),
        );
    }, [editor, $updateToolbar]);

    return (
        <div className='bg-gray-800 rounded-lg p-2' ref={toolbarRef}>
            <div className='flex gap-4 justify-center'>
                {/* <div className='flex gap-2'>
                    <NewNotesFolderDialog folders={folders} setFolders={setFolders} user={user} />
                    <AddNote folders={folders} setFolders={setFolders} user={user} folderIndex={folderIndex} />
                </div> */}
                <p className='text-gray-400'>|</p>
                <HistoryButtons editor={editor} canUndo={canUndo} canRedo={canRedo} />
                <p className='text-gray-400'>|</p>
                <TextButtons editor={editor} isBold={isBold} isItalic={isItalic} isUnderline={isUnderline} isStrikethrough={isStrikethrough} isCode={isCode} />
                <p className='text-gray-400'>|</p>
                <HeadingButtons editor={editor} isHeadings={isHeadings} />
                <p className='text-gray-400'>|</p>
                <AlignmentButtons editor={editor} isBold={isBold} />
            </div>
            <div className='flex gap-4 justify-center'>
                <ListButtons editor={editor} isList={isList} />
                <p className='text-gray-400'>|</p>
                <CustomPluginButtons editor={editor}/>
            </div>
        </div>
    );
}