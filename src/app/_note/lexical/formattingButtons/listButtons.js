import { INSERT_UNORDERED_LIST_COMMAND, INSERT_ORDERED_LIST_COMMAND, INSERT_CHECK_LIST_COMMAND } from '@lexical/list'
import FormatIcon from '../icons';

export default function ListButtons({ editor, isList }) {
    return (
        <div className='flex gap-4'>
            <button
                onClick={() => {
                    editor.dispatchCommand(INSERT_UNORDERED_LIST_COMMAND, undefined);
                }}
                aria-label="Unordered list"
            >
                <FormatIcon name='ul' selectionState={isList.ul} />
            </button>
            <button
                onClick={() => {
                    editor.dispatchCommand(INSERT_ORDERED_LIST_COMMAND, undefined);
                }}
                aria-label="Ordered List"
            >
                <FormatIcon name='ol' selectionState={isList.ol} />
            </button>
            {/* <button
                onClick={() => {
                    editor.dispatchCommand(INSERT_CHECK_LIST_COMMAND, undefined);
                }}
                aria-label="Checklist"
            >
                <FormatIcon name='check_list' />
            </button> */}
        </div>
    )
}