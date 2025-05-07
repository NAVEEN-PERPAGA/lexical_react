import { AlignCenter, AlignJustify, AlignLeft, AlignRight, Bold, Code, Heading1, Heading2, Heading3, Heading4, Heading5, Heading6, Italic, List, ListChecks, ListOrdered, Redo2, Send, Strikethrough, Table, Underline, Undo2 } from 'lucide-react';


export default function FormatIcon({ name, selectionState }) {
    const iconProps = {
        color: selectionState ? '#FF5733' : 'white',
        size: '1.4rem',
        strokeWidth: selectionState ? '3px' : '2.5px'
    }
    switch (name) {
        case 'ul':
            return <List {...iconProps} />
        case 'ol':
            return <ListOrdered {...iconProps} />
        case 'check_list':
            return <ListChecks {...iconProps} />
        case 'bold':
            return <Bold {...iconProps} />
        case 'italic':
            return <Italic {...iconProps} />
        case 'underline':
            return <Underline {...iconProps} />
        case 'strikethrough':
            return <Strikethrough {...iconProps} />
        case 'code':
            return <Code {...iconProps} />
        case 'undo':
            return <Undo2 {...iconProps} />
        case 'redo':
            return <Redo2 {...iconProps} />
        case 'align_left':
            return <AlignLeft {...iconProps} />
        case 'align_right':
            return <AlignRight {...iconProps} />
        case 'align_center':
            return <AlignCenter {...iconProps} />
        case 'justify_align':
            return <AlignJustify {...iconProps} />
        case 'h1':
            return <Heading1 {...iconProps} />
        case 'h2':
            return <Heading2 {...iconProps} />
        case 'h3':
            return <Heading3 {...iconProps} />
        case 'h4':
            return <Heading4 {...iconProps} />
        case 'h5':
            return <Heading5 {...iconProps} />
        case 'h6':
            return <Heading6 {...iconProps} />
        case 'table':
            return <Table {...iconProps} />
        case 'send':
            return <Send {...iconProps} />
        default:
            return;
    }
}