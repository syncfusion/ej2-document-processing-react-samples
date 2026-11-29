import * as React from 'react';
import { SampleBase } from '../common/sample-base';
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

interface FindAndReplaceState {
    findUsing: string;
    findText: string;
    replaceText: string;
    findRegex: string;
    replaceTextRegex: string;
    matchCase: boolean;
    matchWholeWord: boolean;
    replaceFirst: boolean;
}

export default class FindAndReplace extends SampleBase<{}, FindAndReplaceState> {
    constructor(props: {}) {
        super(props);
        this.state = {
            findUsing: '0',
            findText: '{product}',
            replaceText: 'Service',
            findRegex: '{[A-Za-z]+}',
            replaceTextRegex: 'Service',
            matchCase: false,
            matchWholeWord: false,
            replaceFirst: false,
        };
    }

    private handleFindUsingChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        const selectedValue = e.target.value;
        this.setState({
            findUsing: selectedValue,
            matchCase: false,
            matchWholeWord: false,
            replaceFirst: false,
        });
    };

    private handleViewTemplate = (): void => {
        downloadTemplate(inputTemplateUrl, 'FindAndReplaceInput.pptx');
    };

    private handleReplace = (): void => {
        const {
            findUsing,
            findText,
            replaceText,
            findRegex,
            replaceTextRegex,
            matchCase,
            matchWholeWord,
            replaceFirst,
        } = this.state;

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

    render(): React.ReactNode {
        const isRegex = this.state.findUsing === '1';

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
                                value={this.state.findUsing}
                                onChange={this.handleFindUsingChange}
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
                                    value={this.state.findText}
                                    style={{ width: '300px', marginRight: '20px' }}
                                    onChange={(e) => this.setState({ findText: e.target.value })}
                                />
                                <span style={{ marginRight: '10px' }}>Text to Replace :</span>
                                <input
                                    type="text"
                                    id="replaceText"
                                    className="e-input"
                                    value={this.state.replaceText}
                                    style={{ width: '300px' }}
                                    onChange={(e) => this.setState({ replaceText: e.target.value })}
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
                                    value={this.state.findRegex}
                                    style={{ width: '300px', marginRight: '20px' }}
                                    onChange={(e) => this.setState({ findRegex: e.target.value })}
                                />
                                <span style={{ marginRight: '10px' }}>Text to Replace :</span>
                                <input
                                    type="text"
                                    id="replaceTextRegex"
                                    className="e-input"
                                    value={this.state.replaceTextRegex}
                                    style={{ width: '300px' }}
                                    onChange={(e) => this.setState({ replaceTextRegex: e.target.value })}
                                />
                            </div>
                        )}

                        <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
                            <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' }}>
                                <input
                                    type="checkbox"
                                    id="matchCase"
                                    style={{ marginRight: '8px', marginTop: '0px' }}
                                    checked={this.state.matchCase}
                                    disabled={isRegex}
                                    onChange={(e) => this.setState({ matchCase: e.target.checked })}
                                />
                                Match case
                            </label>

                            <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '25px', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' }}>
                                <input
                                    type="checkbox"
                                    id="matchWholeWord"
                                    style={{ marginRight: '8px', marginTop: '0px' }}
                                    checked={this.state.matchWholeWord}
                                    disabled={isRegex}
                                    onChange={(e) => this.setState({ matchWholeWord: e.target.checked })}
                                />
                                Match whole word
                            </label>

                            <label style={{ display: 'inline-flex', alignItems: 'center', fontWeight: 'normal', cursor: isRegex ? 'not-allowed' : 'pointer' }}>
                                <input
                                    type="checkbox"
                                    id="replaceFirst"
                                    style={{ marginRight: '8px', marginTop: '0px' }}
                                    checked={this.state.replaceFirst}
                                    disabled={isRegex}
                                    onChange={(e) => this.setState({ replaceFirst: e.target.checked })}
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
                                onClick={this.handleViewTemplate}
                            />
                            <ButtonComponent
                                id="findAndReplace"
                                cssClass="e-btn"
                                content="Replace"
                                onClick={this.handleReplace}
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
    }
}
