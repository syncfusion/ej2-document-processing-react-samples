import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDataExtractor, TextSearchResult } from '@syncfusion/ej2-pdf-data-extract';
import { PdfDocument } from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';

interface Rectangle {
    x: number;
    y: number;
    width: number;
    height: number;
}

interface OccurrenceInfo {
    pageNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
}

const FindTextFunctional: React.FC = () => {
    const DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
    const DEFAULT_FILENAME = 'PDF Succinctly.pdf';

    const [selectedFile, setSelectedFile] = React.useState<File | null>(null);
    const [currentPdfUrl] = React.useState<string>(DEFAULT_PDF_URL);
    const [filenameDisplay, setFilenameDisplay] = React.useState<string>(DEFAULT_FILENAME);
    const [searchText, setSearchText] = React.useState<string>('PDF');
    const [matchCase, setMatchCase] = React.useState<boolean>(false);
    const [wholeWord, setWholeWord] = React.useState<boolean>(false);
    const [resultText, setResultText] = React.useState<string>('');
    const [errorMessage, setErrorMessage] = React.useState<string>('');
    const [successMessage, setSuccessMessage] = React.useState<string>('');

    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const resultTextareaRef = React.useRef<HTMLTextAreaElement>(null);

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    const readFileAsBytes = React.useCallback(async (file: File): Promise<Uint8Array> => {
        return new Promise((resolve, reject): void => {
            const reader = new FileReader();
            reader.onload = (): void => {
                if (reader.result instanceof ArrayBuffer) {
                    resolve(new Uint8Array(reader.result));
                } else {
                    reject(new Error('Failed to read file'));
                }
            };
            reader.onerror = (): void => {
                reject(new Error('File reading error'));
            };
            reader.readAsArrayBuffer(file);
        });
    }, []);

    const readFromPdfResources = React.useCallback(async (url: string): Promise<Uint8Array> => {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Failed to fetch PDF: ${res.status} ${res.statusText}`);
        }
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    }, []);

    const showError = React.useCallback((message: string): void => {
        setErrorMessage(message);
        setSuccessMessage('');
    }, []);

    const showSuccess = React.useCallback((message: string): void => {
        setSuccessMessage(message);
        setErrorMessage('');
    }, []);

    const clearMessages = React.useCallback((): void => {
        setErrorMessage('');
        setSuccessMessage('');
    }, []);

    const handleFileChange = React.useCallback((): void => {
        const file = fileInputRef.current?.files?.[0];
        if (file) {
            setSelectedFile(file);
            setFilenameDisplay(file.name);
            clearMessages();
        }
    }, [clearMessages]);

    const handleSearchTextChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
        setSearchText(e.target.value);
    }, []);

    const handleMatchCaseChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
        setMatchCase(e.target.checked);
    }, []);

    const handleWholeWordChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>): void => {
        setWholeWord(e.target.checked);
    }, []);

    const handleFindText = React.useCallback(async (): Promise<void> => {
        const trimmedText = searchText.trim();

        if (!trimmedText) {
            showError('Please enter text to search.');
            return;
        }

        clearMessages();
        setResultText('');

        try {
            // Determine which PDF to use
            let pdfBytes: Uint8Array;
            if (selectedFile) {
                pdfBytes = await readFileAsBytes(selectedFile);
            } else {
                pdfBytes = await readFromPdfResources(currentPdfUrl);
            }

            // Create PDF document instance
            const pdf = new PdfDocument(pdfBytes);

            // Use PdfDataExtractor to find text with options
            const extractor = new PdfDataExtractor(pdf);
            const options = {
                caseSensitive: matchCase,
                wholeWord: wholeWord
            };
            const results: TextSearchResult = extractor.findTextSync(trimmedText, options);

            const occurrences: OccurrenceInfo[] = [];
            let totalMatches = 0;

            // Collect all occurrences with coordinates
            results.searchResults.forEach((boundsCollection: Rectangle[], pageNumber: number): void => {
                boundsCollection.forEach((rectangle: Rectangle): void => {
                    occurrences.push({
                        pageNumber: pageNumber,
                        x: rectangle.x,
                        y: rectangle.y,
                        width: rectangle.width,
                        height: rectangle.height
                    });
                    totalMatches++;
                });
            });

            pdf.destroy();

            // Display results
            if (totalMatches > 0) {
                let output = `The text "${trimmedText}" appears ${totalMatches} times in this document\n`;

                occurrences.forEach((occurrence: OccurrenceInfo, index: number): void => {
                    output += `Occurrence ${index + 1} is on page ${occurrence.pageNumber} with the following coordinates: `;
                    output += `X:${occurrence.x}; Y:${occurrence.y}; Width:${occurrence.width}; Height:${occurrence.height}\n`;
                });

                setResultText(output);
                showSuccess(`Search complete. Found ${totalMatches} match(es).`);
            } else {
                setResultText(`No matches found for "${trimmedText}" in the PDF.`);
                showError('Search complete. No matches found.');
            }
        } catch (error) {
            showError(error instanceof Error ? error.message : 'An error occurred during search');
        }
    }, [searchText, selectedFile, currentPdfUrl, matchCase, wholeWord, readFileAsBytes, readFromPdfResources, showError, showSuccess, clearMessages]);

    return (
        <div>
            <style>
                {`
                    table {
                        width: 100%;
                        border-collapse: collapse;
                    }
                    td {
                        vertical-align: top;
                    }
                    label {
                        display: block;
                        margin-bottom: 10px;
                        font-weight: 500;
                    }
                    #searchText {
                        margin-left: 15px;
                        margin-bottom: 10px;
                        width: 200px;
                        background: transparent;                        
                    }
                    textarea {
                        width: 100%;
                        height: 100px;
                        resize: vertical;
                    }
                    #resultTextarea {
                        height: 200px;
                        background: transparent;
                    }
                    .error {
                        color: #d32f2f;
                        margin-top: 10px;
                        padding: 10px;
                        background-color: #ffebee;
                        border-radius: 4px;
                        display: none;
                    }
                    .error.show {
                        display: block;
                    }
                    .success {
                        color: #388e3c;
                        margin-top: 10px;
                        padding: 10px;
                        background-color: #e8f5e9;
                        border-radius: 4px;
                        display: none;
                    }
                    .success.show {
                        display: block;
                    }
                    .choose-btn {
                        margin-top: 15px;
                    }
                    .file-input {
                        position: absolute;
                        width: 1px;
                        height: 1px;
                        padding: 0;
                        margin: -1px;
                        overflow: hidden;
                        clip: rect(0, 0, 0, 0);
                        border: 0;
                    }
                    .file-name {
                        color: #6b7280;
                        margin-left: 8px;
                    }
                    #findBtn {
                        width: 150px;
                        margin-bottom: 15px;
                    }
                    .text-class {
                        font-weight: bold;
                    }
                    .search-label {
                        display: inline-flex;
                    }
                `}
            </style>
            <div className="control-section">
                <div className="tablediv">
                    <span className="rowdiv">
                        Click the button to find text in PDF document using JavaScript PDF Library.
                    </span>
                    <div className="tablediv">
                        <div className="rowdiv">
                            <br />
                            <span className="text-class">Choose a PDF file to perform find text</span>
                            <div className="celldiv">
                                <table>
                                    <tbody>
                                        <tr>
                                            <td align="left">
                                                <input
                                                    ref={fileInputRef}
                                                    id="fileInput"
                                                    className="file-input"
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={handleFileChange}
                                                />
                                                <label htmlFor="fileInput" className="e-btn choose-btn">Choose File</label>
                                                <span className="file-name">{filenameDisplay}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <strong><label className="search-label" htmlFor="searchText">Enter the text to search in the PDF:</label></strong>
                                                <input
                                                    id="searchText"
                                                    type="text"
                                                    placeholder="Enter text to find"
                                                    className="e-input"
                                                    value={searchText}
                                                    onChange={handleSearchTextChange}
                                                />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '30px' }}>
                                                    <input
                                                        type="checkbox"
                                                        id="matchCaseCheckbox"
                                                        style={{ marginRight: '8px', marginTop: '0px' }}
                                                        checked={matchCase}
                                                        onChange={handleMatchCaseChange}
                                                    />
                                                    Match Case
                                                </label>
                                                <label style={{ display: 'inline-flex', alignItems: 'center' }}>
                                                    <input
                                                        type="checkbox"
                                                        id="wholeWordCheckbox"
                                                        style={{ marginRight: '8px', marginTop: '0px' }}
                                                        checked={wholeWord}
                                                        onChange={handleWholeWordChange}
                                                    />
                                                    Whole Word
                                                </label>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <ButtonComponent
                                                    id="findBtn"
                                                    cssClass="e-btn"
                                                    type="button"
                                                    onClick={handleFindText}
                                                >
                                                    Find Text
                                                </ButtonComponent>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <strong><label htmlFor="resultTextarea">Find Text Results:</label></strong>
                                                <textarea
                                                    ref={resultTextareaRef}
                                                    id="resultTextarea"
                                                    className="e-input"
                                                    readOnly={true}
                                                    value={resultText}
                                                ></textarea>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <div
                        id="errorMessage"
                        className={`error ${errorMessage ? 'show' : ''}`}
                    >
                        {errorMessage}
                    </div>
                    <div
                        id="successMessage"
                        className={`success ${successMessage ? 'show' : ''}`}
                    >
                        {successMessage}
                    </div>
                </div>
            </div>
            <div id="action-description" style={{ marginBottom: '10px' }}>
                <p>This sample demonstrates how to search for specific text in a PDF document and retrieve the pages where the text
                    appears.</p>
            </div>
            <div id="description">
                <p>This sample demonstrates the comprehensive text search and find features of the Syncfusion JavaScript PDF
                    Library.
                    It showcases how to search for specific text in PDF documents with advanced search options including
                    case-sensitive matching and whole-word searching. The sample demonstrates how to locate text occurrences,
                    retrieve page numbers, and enable quick navigation to search results within PDF documents.</p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Text search functionality</strong> - Search for specific text strings within PDF documents and
                        retrieve all occurrences.</li>
                    <li><strong>Case-sensitive search</strong> - Perform case-sensitive text searches to find exact matches with
                        matching letter case.</li>
                    <li><strong>Whole word search</strong> - Search for complete words only, excluding partial word matches within
                        larger words.</li>
                    <li><strong>Page-level results</strong> - Retrieve page numbers and locations where search text is found for
                        quick navigation.</li>
                    <li><strong>Multiple occurrences</strong> - Find all instances of search text throughout the entire document.
                    </li>
                    <li><strong>Search result navigation</strong> - Retrieve position information to enable direct navigation to
                        search results.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#find-text">Text
                        Search</a></li>
                    <li><a target="_blank"
                        href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text-extraction#search-for-multiple-text-values-and-get-the-bounds">Searching
                        Multiple Text in PDF</a></li>
                </ul>

                <p><strong>More Resources</strong></p>
                <ul>
                    <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                        PDF Library API Reference</a></li>
                    <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                        Library Overview</a></li>
                </ul>
            </div>
        </div>
    );
};

export default FindTextFunctional;
