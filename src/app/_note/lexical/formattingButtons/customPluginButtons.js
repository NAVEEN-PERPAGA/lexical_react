import FormatIcon from "../icons";
import { INSERT_TABLE_COMMAND } from '@lexical/table';

export default function CustomPluginButtons({ editor }) {
    return (
        <div className='flex gap-4'>
            <button
                onClick={() => {
                    editor.dispatchCommand(INSERT_TABLE_COMMAND, {
                        columns: 5,
                        rows: 5,
                    });
                }}
                aria-label="Format Italics"
            >
                <FormatIcon name='table' />
            </button>
        </div>
    )
}