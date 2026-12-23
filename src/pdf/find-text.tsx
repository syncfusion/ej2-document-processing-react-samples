import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDataExtractor, TextSearchResult } from '@syncfusion/ej2-pdf-data-extract';
import { PdfDocument } from '@syncfusion/ej2-pdf';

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

interface FindTextState {
    selectedFile: File | null;
    currentPdfUrl: string;
    filenameDisplay: string;
    searchText: string;
    matchCase: boolean;
    wholeWord: boolean;
    resultText: string;
    errorMessage: string;
    successMessage: string;
}

export class FindText extends React.Component<{}, FindTextState> {
    private fileInputRef = React.createRef<HTMLInputElement>();
    private resultTextareaRef = React.createRef<HTMLTextAreaElement>();
    private errorMessageRef = React.createRef<HTMLDivElement>();
    private successMessageRef = React.createRef<HTMLDivElement>();
    private searchTextInputRef = React.createRef<HTMLInputElement>();
    private matchCaseCheckboxRef = React.createRef<HTMLInputElement>();
    private wholeWordCheckboxRef = React.createRef<HTMLInputElement>();
    private findBtnRef = React.createRef<any>();

    private readonly DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
    private readonly DEFAULT_FILENAME = 'PDF Succinctly.pdf';

    constructor(props: {}) {
        super(props);
        this.state = {
            selectedFile: null,
            currentPdfUrl: this.DEFAULT_PDF_URL,
            filenameDisplay: this.DEFAULT_FILENAME,
            searchText: 'PDF',
            matchCase: false,
            wholeWord: false,
            resultText: '',
            errorMessage: '',
            successMessage: ''
        };
    }

    readFileAsBytes = async (file: File): Promise<Uint8Array> => {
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
    };

    readFromPdfResources = async (url: string): Promise<Uint8Array> => {
        const res = await fetch(url);
        if (!res.ok) {
            throw new Error(`Failed to fetch PDF: ${res.status} ${res.statusText}`);
        }
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    };

    showError = (message: string): void => {
        this.setState({ errorMessage: message, successMessage: '' });
    };

    showSuccess = (message: string): void => {
        this.setState({ successMessage: message, errorMessage: '' });
    };

    clearMessages = (): void => {
        this.setState({ errorMessage: '', successMessage: '' });
    };

    handleFileChange = (): void => {
        const file = this.fileInputRef.current?.files?.[0];
        if (file) {
            this.setState({
                selectedFile: file,
                filenameDisplay: file.name
            });
            this.clearMessages();
        }
    };

    handleSearchTextChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ searchText: e.target.value });
    };

    handleMatchCaseChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ matchCase: e.target.checked });
    };

    handleWholeWordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ wholeWord: e.target.checked });
    };

    handleFindText = async (): Promise<void> => {
        const searchText = this.state.searchText.trim();

        if (!searchText) {
            this.showError('Please enter text to search.');
            return;
        }

        this.clearMessages();
        this.setState({ resultText: '' });

        try {
            // Determine which PDF to use
            let pdfBytes: Uint8Array;
            if (this.state.selectedFile) {
                pdfBytes = await this.readFileAsBytes(this.state.selectedFile);
            } else {
                pdfBytes = await this.readFromPdfResources(this.state.currentPdfUrl);
            }

            // Create PDF document instance
            const pdf = new PdfDocument(pdfBytes);

            // Use PdfDataExtractor to find text with options
            const extractor = new PdfDataExtractor(pdf);
            const options = {
                caseSensitive: this.state.matchCase,
                wholeWord: this.state.wholeWord
            };
            const results: TextSearchResult = extractor.findTextSync(searchText, options);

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
                let resultText = `The text "${searchText}" appears ${totalMatches} times in this document\n`;

                occurrences.forEach((occurrence: OccurrenceInfo, index: number): void => {
                    resultText += `Occurrence ${index + 1} is on page ${occurrence.pageNumber} with the following coordinates: `;
                    resultText += `X:${occurrence.x}; Y:${occurrence.y}; Width:${occurrence.width}; Height:${occurrence.height}\n`;
                });

                this.setState({ resultText });
                this.showSuccess(`Search complete. Found ${totalMatches} match(es).`);
            } else {
                this.setState({ resultText: `No matches found for "${searchText}" in the PDF.` });
                this.showError('Search complete. No matches found.');
            }
        } catch (error) {
            this.showError(error instanceof Error ? error.message : 'An error occurred during search');
        }
    };

    render(): JSX.Element {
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
                        #resultTextarea {
                            height: 200px;
                            background: transparent;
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
                                                        ref={this.fileInputRef}
                                                        id="fileInput"
                                                        className="file-input"
                                                        type="file"
                                                        accept="application/pdf"
                                                        onChange={this.handleFileChange}
                                                    />
                                                    <label htmlFor="fileInput" className="e-btn choose-btn">Choose File</label>
                                                    <span className="file-name">{this.state.filenameDisplay}</span>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td align="left">
                                                    <strong><label className="search-label" htmlFor="searchText">Enter the text to search in the PDF:</label></strong>
                                                    <input
                                                        ref={this.searchTextInputRef}
                                                        id="searchText"
                                                        type="text"
                                                        className="e-input"
                                                        placeholder="Enter text to find"
                                                        value={this.state.searchText}
                                                        onChange={this.handleSearchTextChange}
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <td align="left">
                                                    <label style={{ display: 'inline-flex', alignItems: 'center', marginRight: '30px' }}>
                                                        <input
                                                            ref={this.matchCaseCheckboxRef}
                                                            type="checkbox"
                                                            id="matchCaseCheckbox"
                                                            style={{ marginRight: '8px', marginTop: '0px' }}
                                                            checked={this.state.matchCase}
                                                            onChange={this.handleMatchCaseChange}
                                                        />
                                                        Match Case
                                                    </label>
                                                    <label style={{ display: 'inline-flex', alignItems: 'center' }}>
                                                        <input
                                                            ref={this.wholeWordCheckboxRef}
                                                            type="checkbox"
                                                            id="wholeWordCheckbox"
                                                            style={{ marginRight: '8px', marginTop: '0px' }}
                                                            checked={this.state.wholeWord}
                                                            onChange={this.handleWholeWordChange}
                                                        />
                                                        Whole Word
                                                    </label>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td align="left">
                                                    <ButtonComponent
                                                        ref={this.findBtnRef}
                                                        id="findBtn"
                                                        cssClass="e-btn"
                                                        type="button"
                                                        onClick={this.handleFindText}
                                                    >
                                                        Find Text
                                                    </ButtonComponent>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td align="left">
                                                    <strong><label htmlFor="resultTextarea">Find Text Results:</label></strong>
                                                    <textarea
                                                        ref={this.resultTextareaRef}
                                                        id="resultTextarea"
                                                        className="e-input"
                                                        readOnly={true}
                                                        value={this.state.resultText}
                                                    ></textarea>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                        <div
                            ref={this.errorMessageRef}
                            id="errorMessage"
                            className={`error ${this.state.errorMessage ? 'show' : ''}`}
                        >
                            {this.state.errorMessage}
                        </div>
                        <div
                            ref={this.successMessageRef}
                            id="successMessage"
                            className={`success ${this.state.successMessage ? 'show' : ''}`}
                        >
                            {this.state.successMessage}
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
    }
}
