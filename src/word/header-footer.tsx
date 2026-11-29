import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    FieldType,
    HeaderFooter as WordHeaderFooter,
    PageNumberStyle,
    Paragraph,
    Section,
    TabJustification,
    TabLeader,
    BorderStyle,
    ParagraphAlignment,
    WordDocument
} from '@syncfusion/ej2-docx';

type Doc = ReturnType<typeof WordDocument.create>;

const WORD_RESOURCE_BASE = 'https://document.syncfusion.com/content/word-resources/';

async function fetchImageBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
    }
    return new Uint8Array(await response.arrayBuffer());
}

function insertHeaderFooter(document: Doc, section: Section, header: WordHeaderFooter, footer: WordHeaderFooter,
    headerText: string, borderType: BorderStyle, logoBytes: Uint8Array, includeNumPages: boolean = false): void {
    let headerPar: Paragraph;
    const table = header.appendTable();
    table.tableFormat.borders.borderType = borderType;
    table.resetCells(1, 2);
    for (let r = 0; r < table.rows.length; r++) {
        for (let c = 0; c < table.rows[r].cells.length; c++) {
            table.rows[r].cells[c].width = 265;
        }
    }

    // Logo
    headerPar = table.rows[0].cells[0].appendParagraph();
    headerPar.paragraphFormat.afterSpacing = 0;
    const picture = headerPar.appendImage(logoBytes);
    picture.width = 232.5;
    picture.height = 54.75;

    // Address
    headerPar = table.rows[0].cells[1].appendParagraph();
    headerPar.paragraphFormat.afterSpacing = 0;
    let txt = headerPar.appendText('Company Headquarters,\n2501 Aerial Center Parkway,\nSuite 110, Morrisville, NC 27560,\nTEL 1-888-936-8638.');
    txt.characterFormat.fontSize = 12;
    txt.characterFormat.characterSpacing = 1.7;
    headerPar.paragraphFormat.horizontalAlignment = ParagraphAlignment.Right;

    // Header text
    headerPar = header.appendParagraph();
    headerPar.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
    txt = headerPar.appendText(headerText);
    txt.characterFormat.characterSpacing = 1.7;

    // Footer
    const footerPar = footer.appendParagraph();
    footerPar.paragraphFormat.tabs.addTab(523, TabJustification.Right, TabLeader.NoLeader);
    footerPar.appendText('Copyright Northwind Inc. 2001 - 2017');
    footerPar.appendText('\tPage ');
    footerPar.appendField('Page', FieldType.Page);
    if (includeNumPages) {
        footerPar.appendText(' of ');
        footerPar.appendField('TotalNumberOfPages', FieldType.NumPages);
    }

    section.pageSetup.restartPageNumbering = true;
    section.pageSetup.pageStartingNumber = 1;
    section.pageSetup.pageNumberStyle = PageNumberStyle.Arabic;
}

function insertFirstPageHeaderFooter(document: Doc, section: Section, logo: Uint8Array): void {
    insertHeaderFooter(document, section, section.headersFooters.firstPageHeader, section.headersFooters.firstPageFooter,
        'First Page Header', BorderStyle.None, logo);
}

function insertOddPageHeaderFooter(document: Doc, section: Section, logo: Uint8Array): void {
    insertHeaderFooter(document, section, section.headersFooters.oddHeader, section.headersFooters.oddFooter,
        'Odd Page Header', BorderStyle.None, logo);
}

function insertEvenPageHeaderFooter(document: Doc, section: Section, logo: Uint8Array): void {
    insertHeaderFooter(document, section, section.headersFooters.evenHeader, section.headersFooters.evenFooter,
        'Even Page Header', BorderStyle.Single, logo, true);
}

async function generateHeaderFooter(differentFirstPage: boolean, differentOddEvenPages: boolean): Promise<void> {
    const [logo, textBytes] = await Promise.all([
        fetchImageBytes(WORD_RESOURCE_BASE + 'Northwind_logo.png'),
        fetchImageBytes(WORD_RESOURCE_BASE + 'WinFAQ.txt')
    ]);
    const text: string = new TextDecoder('utf-16le').decode(textBytes);
    const doc = WordDocument.create();
    const section = doc.lastSection;
    if (differentFirstPage) {
        section.pageSetup.differentFirstPage = true;
        insertFirstPageHeaderFooter(doc, section, logo);
        if (differentOddEvenPages) {
            section.pageSetup.differentOddAndEvenPages = true;
            insertOddPageHeaderFooter(doc, section, logo);
            insertEvenPageHeaderFooter(doc, section, logo);
        } else {
            insertOddPageHeaderFooter(doc, section, logo);
        }
    } else if (differentOddEvenPages) {
        section.pageSetup.differentOddAndEvenPages = true;
        insertOddPageHeaderFooter(doc, section, logo);
        insertEvenPageHeaderFooter(doc, section, logo);
    } else {
        insertOddPageHeaderFooter(doc, section, logo);
    }
    const paragraph = section.body.paragraphs[0];
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.appendText(text);
    doc.save('HeaderAndFooter.docx');
}


interface HeaderFooterState {
    differentFirstPage: boolean;
    differentOddEven: boolean;
}

export default class HeaderFooter extends SampleBase<{}, HeaderFooterState> {

    constructor(props: {}) {
        super(props);
        this.state = {
            differentFirstPage: true,
            differentOddEven: true
        };
    }

    private onFirstPageChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ differentFirstPage: e.target.checked });
    };

    private onOddEvenChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ differentOddEven: e.target.checked });
    };


    private generate = (): void => {
        generateHeaderFooter(this.state.differentFirstPage, this.state.differentOddEven);
    };

    render(): React.ReactNode {
        return (

        <div>
            <div className="control-section" style={{ height: 'calc(100vh - 230px)' }}>
                <div className="tablediv" style={{ fontSize: '14px' }}>
                    <div className="rowdiv">
                        <div className="celldiv">
                            <table width="100%">
                                <tbody>
                                    <tr>
                                        <td>Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document.</td>
                                    </tr>
                                    <tr>
                                        <td align="left">
                                            <br />
                                            <label style={{ display: 'inline-flex', alignItems: 'center' }}>
                                                <input type="checkbox" checked={this.state.differentFirstPage} onChange={this.onFirstPageChange} style={{ marginRight: '8px', marginTop: 0 }} />
                                                Different first page
                                            </label>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left">
                                            <label style={{ display: 'inline-flex', alignItems: 'center' }}>
                                                <input type="checkbox" checked={this.state.differentOddEven} onChange={this.onOddEvenChange} style={{ marginRight: '8px', marginTop: 0 }} />
                                                Different odd and even pages
                                            </label>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td align="left">
                                            <br />
                                            <ButtonComponent
                                                id="wordHeaderFooterBtn"
                                                cssClass="e-btn"
                                                content="Generate Document"
                                                style={{ width: '150px', textTransform: 'capitalize' }}
                                                onClick={this.generate}
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates how to insert headers and footers to the Word document using JavaScript Word Library.</p>
            </div>
            <div id="description">
                <p>This sample creates a Word document with headers and footers that contain a logo, company address, header text and page number fields. The first page and odd/even pages can optionally have different headers and footers.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Different first page</strong> — use a separate header and footer for the first page.</li>
                    <li><strong>Different odd and even pages</strong> — use separate headers and footers for odd and even pages.</li>
                    <li><strong>Page number fields</strong> — insert <code>Page</code> and <code>NumPages</code> fields in the footer.</li>
                    <li><strong>Tables and images</strong> — lay out the header using a table with an image.</li>
                </ul>
                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-sections">Working with Sections</a></li>
                </ul>
            </div>
        </div>
        );
    }
}
