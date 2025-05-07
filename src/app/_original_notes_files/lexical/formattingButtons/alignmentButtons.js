import FormatIcon from "../icons";
import { FORMAT_ELEMENT_COMMAND } from "lexical";

export default function AlignmentButtons({editor, isBold}) {
    return (
        <div className='flex gap-4'>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'left');
                }}
                aria-label="Left Align">
                <FormatIcon name='align_left' />
            </button>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'center');
                }}
                aria-label="Center Align"
            >
                <FormatIcon name='align_center' />
            </button>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'right');
                }}
                aria-label="Right Align"
            >
                <FormatIcon name='align_right' />
            </button>
            <button
                onClick={() => {
                    editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, 'justify');
                }}
                aria-label="Justify Align"
            >
                <FormatIcon name='justify_align' />
            </button>
        </div>
    )
}