import FormatIcon from "../icons"
import { $createHeadingNode } from '@lexical/rich-text'
import { $setBlocksType } from '@lexical/selection'
import { $getSelection } from "lexical"

export default function HeadingButtons({ editor, isHeadings }) {
    return (
        <div className='flex gap-4'>
            <HeadingButton editor={editor} heading='h1' selectionState={isHeadings.h1} />
            <HeadingButton editor={editor} heading='h2' selectionState={isHeadings.h2} />
            <HeadingButton editor={editor} heading='h3' selectionState={isHeadings.h3} />
            <HeadingButton editor={editor} heading='h4' selectionState={isHeadings.h4} />
            <HeadingButton editor={editor} heading='h5' selectionState={isHeadings.h5} />
            <HeadingButton editor={editor} heading='h6' selectionState={isHeadings.h6} />
        </div>
    )
}

const HeadingButton = ({ editor, heading, selectionState }) => {
    const HeadingIcon = () => {
        if (heading === 'h1') {
            return <FormatIcon name='h1' selectionState={selectionState} />
        }
        if (heading === 'h2') {
            return <FormatIcon name='h2' selectionState={selectionState} />
        }
        if (heading === 'h3') {
            return <FormatIcon name='h3' selectionState={selectionState} />
        }
        if (heading === 'h4') {
            return <FormatIcon name='h4' selectionState={selectionState} />
        }
        if (heading === 'h5') {
            return <FormatIcon name='h5' selectionState={selectionState} />
        }
        if (heading === 'h6') {
            return <FormatIcon name='h6' selectionState={selectionState} />
        }
    }
    return (
        <button
            onClick={() => {
                editor.update(() => {
                    const selection = $getSelection();
                    $setBlocksType(selection, () => $createHeadingNode(heading));
                });
            }}
            aria-label={`Format ${heading}`}
        >
            <HeadingIcon />
        </button>
    )
}