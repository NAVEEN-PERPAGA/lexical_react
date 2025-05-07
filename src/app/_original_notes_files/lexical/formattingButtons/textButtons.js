import FormatIcon from "../icons";
import { FORMAT_TEXT_COMMAND } from "lexical";
import { $getSelection, $isRangeSelection } from "lexical";
import { $createCodeNode } from '@lexical/code';

export default function TextButtons({ editor, isBold, isItalic, isCode, isUnderline, isStrikethrough, }) {
    return (
        <div className='flex gap-4'>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'bold');
                }}
                aria-label="Format Bold"
            >
                <FormatIcon name='bold' selectionState={isBold} />
            </button>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'italic');
                }}
                aria-label="Format Italics"
            >
                <FormatIcon name='italic' selectionState={isItalic} />
            </button>
            {/* <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'underline');
                }}
                aria-label="Format Underline"
            >
                <FormatIcon name='underline' selectionState={isUnderline}/>
            </button>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_TEXT_COMMAND, 'strikethrough');
                }}
                aria-label="Format Strikethrough">
                <FormatIcon name='strikethrough' selectionState={isStrikethrough}/>
            </button> */}
            <button
                onClick={() => {
                    editor.update(() => {
                        let selection = $getSelection();
                        if (selection !== null) {
                            if (selection.isCollapsed()) {
                                $setBlocksType(selection, () => $createCodeNode());
                            } else {
                                const textContent = selection.getTextContent();
                                const codeNode = $createCodeNode();
                                selection.insertNodes([codeNode]);
                                selection = $getSelection();
                                if ($isRangeSelection(selection)) {
                                    selection.insertRawText(textContent);
                                }
                            }
                        }
                    });
                }}
                aria-label="Format Code">
                <FormatIcon name='code' selectionState={isCode} />
            </button>
        </div>
    )
}