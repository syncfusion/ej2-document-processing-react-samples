import * as React from 'react';
import { updateSampleSection } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { Presentation } from '@syncfusion/ej2-pptx';

const inputTemplateUrl =
    'https://document.syncfusion.com/content/powerpoint-resources/FindAndHighlightInput.pptx';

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

export async function findAndHighlight(
    searchText: string,
    matchCase: boolean,
    matchWholeWord: boolean,
    highlightFirst: boolean
): Promise<void> {
    const response = await fetch(inputTemplateUrl);
    const pptxBytes = new Uint8Array(await response.arrayBuffer());
    const presentation = await Presentation.open(pptxBytes);

    if (highlightFirst) {
        const textSelection = presentation.find(
            searchText,
            matchCase,
            matchWholeWord
        );

        if (textSelection) {
            const textPart = textSelection.getAsOneTextPart();
            textPart.font.highlightColor = '#FBF719';
        }
    } else {
        const textSelections = presentation.findAll(
            searchText,
            matchCase,
            matchWholeWord
        );

        for (const textSelection of textSelections) {
            const textPart = textSelection.getAsOneTextPart();
            textPart.font.highlightColor = '#FBF719';
        }
    }

    await presentation.save('FindAndHighlight.pptx');
}

const FindAndHighlightFunctional: React.FC = () => {
    const [searchText, setSearchText] = React.useState<string>('product');
    const [matchCase, setMatchCase] = React.useState<boolean>(false);
    const [matchWholeWord, setMatchWholeWord] = React.useState<boolean>(false);
    const [highlightFirst, setHighlightFirst] = React.useState<boolean>(false);

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    const handleViewTemplate = (): void => {
        downloadTemplate(inputTemplateUrl, 'FindAndHighlightInput.pptx');
    };

    const handleHighlight = (): void => {
        void findAndHighlight(searchText, matchCase, matchWholeWord, highlightFirst);
    };

    return (
        <div>
            <div className="control-section" style={{ height: 'calc(100vh - 230px)' }}>
                <div className="tablediv" style={{ fontSize: '14px' }}>
                    Click the button to view the generated PowerPoint document. Please note that Microsoft PowerPoint Viewer or Microsoft PowerPoint is required to view the resultant PowerPoint document.

                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center' }}>
                        <span style={{ marginRight: '10px' }}>Text to Highlight :</span>
                        <input
                            type="text"
                            id="searchText"
                            className="e-input"
                            value={searchText}
                            style={{ width: '300px' }}
                            onChange={(e) => setSearchText(e.target.value)}
                        />
                    </div>

                    <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                        <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                id="matchCase"
                                style={{ marginRight: '8px', marginTop: '0px' }}
                                checked={matchCase}
                                onChange={(e) => setMatchCase(e.target.checked)}
                            />
                            Match case
                        </label>

                        <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                id="matchWholeWord"
                                style={{ marginRight: '8px', marginTop: '0px' }}
                                checked={matchWholeWord}
                                onChange={(e) => setMatchWholeWord(e.target.checked)}
                            />
                            Match whole word
                        </label>

                        <label style={{ display: 'inline-flex', alignItems: 'center', fontWeight: 'normal', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                id="highlightFirst"
                                style={{ marginRight: '8px', marginTop: '0px' }}
                                checked={highlightFirst}
                                onChange={(e) => setHighlightFirst(e.target.checked)}
                            />
                            Highlight only the first occurrence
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
                            id="findAndHighlight"
                            cssClass="e-btn"
                            content="Highlight"
                            onClick={handleHighlight}
                        />
                    </div>
                </div>
            </div>

            <div id="action-description">
                <p>
                    This sample demonstrates how to find and highlight text in a PowerPoint presentation using the{' '}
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
                    This sample demonstrates how to search for text and apply highlight color to matching text parts in an existing PowerPoint presentation.
                </p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Find text</strong> - Search for text with options to match case and whole word.</li>
                    <li><strong>Highlight text</strong> - Apply a highlight color to matching text selections across slides.</li>
                    <li><strong>Highlight first or all occurrences</strong> - Highlight only the first occurrence or all occurrences across the presentation.</li>
                </ul>
            </div>
        </div>
    );
};

export default FindAndHighlightFunctional;
