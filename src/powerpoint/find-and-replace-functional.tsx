import * as React from 'react';
import { updateSampleSection } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { Presentation } from '@syncfusion/ej2-pptx';

const inputTemplateUrl =
    'https://document.syncfusion.com/content/powerpoint-resources/FindAndReplaceInput.pptx';

function downloadTemplate(url: string, fileName: string): void {
    fetch(url, { cache: 'no-cache' })
        .then((res: Response) => {
            if (!res.ok) {
                throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);
            }
            return res.blob();
        })
        .then((blob: Blob) => {
            const objectUrl: string = URL.createObjectURL(blob);
            const a: HTMLAnchorElement = document.createElement('a');
            a.href = objectUrl;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(objectUrl);
        })
        .catch((err: Error) => {
            console.error('View Template failed:', err);
        });
}

export async function findAndReplace(
    findUsing: string,
    findText: string,
    replaceText: string,
    findRegex: string,
    replaceTextRegex: string,
    matchCase: boolean,
    matchWholeWord: boolean,
    replaceFirst: boolean
): Promise<void> {
    const response = await fetch(inputTemplateUrl);
    const pptxBytes = new Uint8Array(await response.arrayBuffer());
    const presentation = await Presentation.open(pptxBytes);

    if (findUsing === '0') {
        if (replaceFirst) {
            const textSelection = presentation.find(
                findText,
                matchCase,
                matchWholeWord
            );

            if (textSelection) {
                textSelection.getAsOneTextPart().text = replaceText;
            }
        } else {
            const textSelections = presentation.findAll(
                findText,
                matchCase,
                matchWholeWord
            );

            for (const textSelection of textSelections) {
                textSelection.getAsOneTextPart().text = replaceText;
            }
        }
    } else {
        const regex = new RegExp(findRegex, 'g');
        const textSelections = presentation.findAll(regex);

        for (const textSelection of textSelections) {
            textSelection.getAsOneTextPart().text = replaceTextRegex;
        }
    }

    await presentation.save('FindAndReplace.pptx');
}

const FindAndReplaceFunctional: React.FC = () => {
    const [findUsing, setFindUsing] = React.useState<string>('0');
    const [findText, setFindText] = React.useState<string>('{product}');
    const [replaceText, setReplaceText] = React.useState<string>('Service');
    const [findRegex, setFindRegex] = React.useState<string>('{[A-Za-z]+}');
    const [replaceTextRegex, setReplaceTextRegex] = React.useState<string>('Service');
    const [matchCase, setMatchCase] = React.useState<boolean>(false);
    const [matchWholeWord, setMatchWholeWord] = React.useState<boolean>(false);
    const [replaceFirst, setReplaceFirst] = React.useState<boolean>(false);

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    const handleFindUsingChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        const selectedValue = e.target.value;
        setFindUsing(selectedValue);
        setMatchCase(false);
        setMatchWholeWord(false);
        setReplaceFirst(false);
    };

    const handleViewTemplate = (): void => {
        downloadTemplate(inputTemplateUrl, 'FindAndReplaceInput.pptx');
    };

    const handleReplace = (): void => {
        void findAndReplace(
            findUsing,
            findText,
            replaceText,
            findRegex,
            replaceTextRegex,
            matchCase,
            matchWholeWord,
            replaceFirst
        );
    };

    const isRegex = findUsing === '1';

    return (
        <div>
            <div className="control-section" style={{ height: 'calc(100vh - 230px)' }}>
                <div className="tablediv" style={{ fontSize: '14px' }}>
                    Click the button to view the generated PowerPoint document. Please note that Microsoft PowerPoint Viewer or Microsoft PowerPoint is required to view the resultant PowerPoint document.

                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center' }}>
                        <span style={{ marginRight: '10px' }}>Find using:</span>
                        <select
                            id="findUsing"
                            className="e-input"
                            style={{ width: 'auto' }}
                            value={findUsing}
                            onChange={handleFindUsingChange}
                        >
                            <option value="0">Text</option>
                            <option value="1">Regex</option>
                        </select>
                    </div>

                    {!isRegex && (
                        <div
                            style={{ marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}
                            id="findTextContainer"
                        >
                            <span style={{ marginRight: '10px' }}>Text to Find :</span>
                            <input
                                type="text"
                                id="findText"
                                className="e-input"
                                value={findText}
                                style={{ width: '300px', marginRight: '20px' }}
                                onChange={(e) => setFindText(e.target.value)}
                            />
                            <span style={{ marginRight: '10px' }}>Text to Replace :</span>
                            <input
                                type="text"
                                id="replaceText"
                                className="e-input"
                                value={replaceText}
                                style={{ width: '300px' }}
                                onChange={(e) => setReplaceText(e.target.value)}
                            />
                        </div>
                    )}

                    {isRegex && (
                        <div
                            style={{ marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}
                            id="findRegexContainer"
                        >
                            <span style={{ marginRight: '10px' }}>Regex to Find :</span>
                            <input
                                type="text"
                                id="findRegex"
                                className="e-input"
                                value={findRegex}
                                style={{ width: '300px', marginRight: '20px' }}
                                onChange={(e) => setFindRegex(e.target.value)}
                            />
                            <span style={{ marginRight: '10px' }}>Text to Replace :</span>
                            <input
                                type="text"
                                id="replaceTextRegex"
                                className="e-input"
                                value={replaceTextRegex}
                                style={{ width: '300px' }}
                                onChange={(e) => setReplaceTextRegex(e.target.value)}
                            />
                        </div>
                    )}

                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' }}>
                            <input
                                type="checkbox"
                                id="matchCase"
                                style={{ marginRight: '8px', marginTop: '0px' }}
                                checked={matchCase}
                                disabled={isRegex}
                                onChange={(e) => setMatchCase(e.target.checked)}
                            />
                            Match case
                        </label>

                        <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' }}>
                            <input
                                type="checkbox"
                                id="matchWholeWord"
                                style={{ marginRight: '8px', marginTop: '0px' }}
                                checked={matchWholeWord}
                                disabled={isRegex}
                                onChange={(e) => setMatchWholeWord(e.target.checked)}
                            />
                            Match whole word
                        </label>

                        <label style={{ display: 'inline-flex', alignItems: 'center', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' }}>
                            <input
                                type="checkbox"
                                id="replaceFirst"
                                style={{ marginRight: '8px', marginTop: '0px' }}
                                checked={replaceFirst}
                                disabled={isRegex}
                                onChange={(e) => setReplaceFirst(e.target.checked)}
                            />
                            Replace only the first occurrence
                        </label>
                    </div>

                    <div style={{ marginTop: '15px' }}>
                        <ButtonComponent
                            id="viewTemplate"
                            cssClass="e-btn"
                            content="View Input Template"
                            style={{ marginRight: '10px' }}
                            onClick={handleViewTemplate}
                        />
                        <ButtonComponent
                            id="findAndReplace"
                            cssClass="e-btn"
                            content="Replace"
                            onClick={handleReplace}
                        />
                    </div>
                </div>
            </div>

            <div id="action-description">
                <p>
                    This sample demonstrates how to find and replace text in a PowerPoint presentation using the{' '}
                    <a
                        href="https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/overview"
                        style={{ textDecoration: 'none' }}
                    >
                        JavaScript PowerPoint library
                    </a>.
                </p>
            </div>

            <div id="description">
                <p>
                    This sample demonstrates how to find and replace text in an existing PowerPoint presentation using text matching or regular expressions.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Find using text</strong> - Find and replace text with options to match case and whole word.</li>
                    <li><strong>Find using regular expressions</strong> - Search and replace text based on regex patterns.</li>
                    <li><strong>Replace first or all occurrences</strong> - Replace only the first occurrence or all occurrences across the presentation.</li>
                </ul>
            </div>
        </div>
    );
};

export default FindAndReplaceFunctional;
