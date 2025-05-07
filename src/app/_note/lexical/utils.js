export const headingStates = (selection, isHeadings, setIsHeadings) => {
    const anchorNode = selection.anchor.getNode();
    const parentBlock = anchorNode.getTopLevelElementOrThrow();
    if (parentBlock.getType() === 'heading') {
        if (parentBlock.getTag() === 'h1') {
            setIsHeadings({ ...isHeadings, h1: true })
        }
        if (parentBlock.getTag() === 'h2') {
            setIsHeadings({ ...isHeadings, h2: true })
        }
        if (parentBlock.getTag() === 'h3') {
            setIsHeadings({ ...isHeadings, h3: true })
        }
        if (parentBlock.getTag() === 'h4') {
            setIsHeadings({ ...isHeadings, h4: true })
        }
        if (parentBlock.getTag() === 'h5') {
            setIsHeadings({ ...isHeadings, h5: true })
        }
        if (parentBlock.getTag() === 'h6') {
            setIsHeadings({ ...isHeadings, h6: true })
        }
    } else {
        setIsHeadings({ ...isHeadings, h1: false, h2: false, h3: false, h4: false, h5: false, h6: false })
    }
}

export const listStates = (selection, isList, setIsList) => {
    const anchorNode = selection.anchor.getNode();
    const parentBlock = anchorNode.getTopLevelElementOrThrow();
    if (parentBlock.getType() === 'list') {
        if (parentBlock.getTag() === 'ol') {
            setIsList({ ...isList, ol: true })
        }
        if (parentBlock.getTag() === 'ul') {
            setIsList({ ...isList, ul: true })
        }
    } else {
        setIsList({ ol: false, ul: false })
    }
    // const alignment = parentBlock.getStyle ? parentBlock.getStyle('textAlign') : null;
    // console.log(11, alignment)
    console.log(11, parentBlock.getType())
    // console.log(11, parentBlock.getTag())
}

export const CodeState = (selection, isCode, setIsCode) => {
    const anchorNode = selection.anchor.getNode();
    const parentBlock = anchorNode.getTopLevelElementOrThrow();
    if (parentBlock.getType() === 'code') {
        setIsCode(true)
    } else {
        setIsCode(false)
    }
}