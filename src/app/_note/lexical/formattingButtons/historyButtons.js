import { UNDO_COMMAND, REDO_COMMAND } from "lexical";
import FormatIcon from "../icons";

export default function HistoryButtons({ editor, canUndo, canRedo }) {
    return (
        <div className='flex gap-4'>
            <button
                disabled={!canUndo}
                onClick={() => {
                    editor.dispatchCommand(UNDO_COMMAND, undefined);
                }}
                aria-label="Undo"
            >
                <FormatIcon name='undo' selectionState={canUndo} />
            </button>
            <button
                disabled={!canRedo}
                onClick={() => {
                    editor.dispatchCommand(REDO_COMMAND, undefined);
                }}
                className="toolbar-item"
                aria-label="Redo"
            >
                <FormatIcon name='redo' selectionState={canRedo} />
            </button>
        </div>
    )
}