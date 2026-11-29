import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    AutoFitType,
    TableAlignment,
    TableCellVerticalAlignment,
    BorderStyle,
    Color,
    ParagraphAlignment,
    WordDocument
} from '@syncfusion/ej2-docx';

type Doc = ReturnType<typeof WordDocument.create>;

const FORMAT_TABLE_IMAGES: string[] = ['Apple_Juice.png', 'Grape_Juice.png', 'Hot_Soup.png'];

const WORD_RESOURCE_BASE = 'https://document.syncfusion.com/content/word-resources/';

async function fetchImageBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
    }
    return new Uint8Array(await response.arrayBuffer());
}

function createFormatTableDocument(images: Uint8Array[]): void {
    const document = WordDocument.create();
    let section = document.sections[0];
    section.pageSetup.margins.all = 50;
    section.pageSetup.differentFirstPage = true;
    let paragraph = section.body.paragraphs[0];
    let textRange;

    // ---------------- Table Cell Spacing ----------------
    textRange = paragraph.appendTextRange();
    textRange.text = 'Table Cell spacing...';
    textRange.characterFormat.fontSize = 14;
    section.body.appendParagraph();

    let table = section.body.appendTable();
    table.resetCells(25, 5);
    table.tableFormat.borders.borderType = BorderStyle.DotDash;
    table.tableFormat.paddings.all = 5;
    table.tableFormat.cellSpacing = 2;
    for (let r = 0; r < table.rows.length; r++) {
        table.rows[r].rowFormat.isBreakAcrossPages = true;
    }
    table.rows[0].isHeader = true;

    for (let i = 0; i < table.rows[0].cells.length; i++) {
        const cell = table.rows[0].cells[i];
        paragraph = cell.paragraphs[0] || cell.appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
        textRange = paragraph.appendTextRange();
        textRange.text = 'Header ' + (i + 1);
        textRange.characterFormat.fontName = 'Bitstream Vera Serif';
        textRange.characterFormat.fontSize = 10;
        textRange.characterFormat.bold = true;
        textRange.characterFormat.textColor = Color.DarkBlue;
        cell.cellFormat.backColor = 'CBD3E2';
    }
    for (let i = 1; i < table.rows.length; i++) {
        for (let j = 0; j < 5; j++) {
            const cell = table.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            textRange.text = 'Cell ' + i + ' , ' + (j + 1);
            textRange.characterFormat.textColor = Color.Orange;
            textRange.characterFormat.bold = true;
            cell.cellFormat.backColor = i % 2 === 1 ? 'E7EBF5' : 'F6F9FF';
        }
    }
    table.autoFit(AutoFitType.FitToContent);

    // ---------------- Nested Table ----------------
    section.body.appendParagraph();
    paragraph = section.body.appendParagraph();
    paragraph.paragraphFormat.pageBreakBefore = true;
    textRange = paragraph.appendTextRange();
    textRange.text = 'Nested Table...';
    textRange.characterFormat.fontSize = 14;
    section.body.appendParagraph();

    table = section.body.appendTable();
    table.resetCells(5, 3);
    table.tableFormat.paddings.all = 5;
    table.tableFormat.cellSpacing = 2.5;
    table.tableFormat.borders.borderType = BorderStyle.DotDash;

    for (let i = 0; i < table.rows.length; i++) {
        for (let j = 0; j < 3; j++) {
            const cell = table.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            if (i === 0) {
                textRange.text = 'Header ' + (j + 1);
                textRange.characterFormat.fontName = 'Bitstream Vera Serif';
                textRange.characterFormat.fontSize = 10;
                textRange.characterFormat.textColor = Color.DarkBlue;
                cell.cellFormat.backColor = 'F29732';
            } else {
                textRange.text = i === 2 && j === 2 ? 'Nested Table' : 'Cell ' + i + ' , ' + (j + 1);
                textRange.characterFormat.textColor = Color.Orange;
            }
            textRange.characterFormat.bold = true;
            if (j === 2) { cell.width = 200; }
        }
    }

    // Adding a nested table.
    const nestTable = table.rows[2].cells[2].appendTable();
    nestTable.resetCells(3, 3);
    nestTable.tableFormat.borders.borderType = BorderStyle.DotDash;
    nestTable.tableFormat.horizontalAlignment = TableAlignment.Center;
    for (let i = 0; i < nestTable.rows.length; i++) {
        for (let j = 0; j < 3; j++) {
            const cell = nestTable.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
            cell.cellFormat.backColor = 'E7EBF5';
            textRange = paragraph.appendTextRange();
            textRange.text = 'Cell ' + i + ' , ' + (j + 1);
            textRange.characterFormat.textColor = Color.Black;
            textRange.characterFormat.bold = true;
        }
    }
    nestTable.autoFit(AutoFitType.FitToContent);
    table.autoFit(AutoFitType.FitToWindow);

    // ---------------- Table with Images ----------------
    section = document.addSection();
    paragraph = section.body.appendParagraph();
    textRange = paragraph.appendTextRange();
    textRange.text = 'Table with Images';
    textRange.characterFormat.fontSize = 13;
    textRange.characterFormat.textColor = Color.DarkBlue;
    textRange.characterFormat.bold = true;
    section.body.appendParagraph();

    table = section.body.appendTable();
    table.resetCells(1, 3);
    const headings = ['SNO', 'Drinks', 'Showcase Image'];
    table.rows[0].height = 25;
    for (let i = 0; i < 3; i++) {
        const cell = table.rows[0].cells[i];
        paragraph = cell.paragraphs[0] || cell.appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
        textRange = paragraph.appendTextRange();
        textRange.text = headings[i];
        textRange.characterFormat.bold = true;
        textRange.characterFormat.fontName = 'Cambria';
        textRange.characterFormat.fontSize = 11;
        textRange.characterFormat.textColor = Color.White;
        if (i === 0) { cell.width = 50; }
        if (i === 2) { cell.width = 200; }
        cell.cellFormat.verticalAlignment = TableCellVerticalAlignment.Center;
        cell.cellFormat.backColor = '9DA1BE';
        cell.cellFormat.borders.borderType = BorderStyle.Single;
    }

    const names = ['Apple Juice', 'Grape Juice', 'Hot Soup'];
    for (let k = 0; k < names.length; k++) {
        const row = table.appendRow();
        const values = [String(k + 1), names[k]];
        for (let c = 0; c < 2; c++) {
            paragraph = row.cells[c].paragraphs[0] || row.cells[c].appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            textRange.text = values[c];
            textRange.characterFormat.bold = true;
            textRange.characterFormat.fontSize = 10;
            if (c === 1) { textRange.characterFormat.textColor = Color.DarkSlateBlue; }
        }
        paragraph = row.cells[2].paragraphs[0] || row.cells[2].appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
        paragraph.appendImage(images[k]);
        for (let c = 0; c < 3; c++) {
            row.cells[c].cellFormat.verticalAlignment = TableCellVerticalAlignment.Center;
            row.cells[c].cellFormat.borders.borderType = BorderStyle.Single;
            row.cells[c].cellFormat.backColor = 'D9DFEF';
        }
    }
    table.autoFit(AutoFitType.FixedColumnWidth);
    document.save('FormatTable.docx');
}

async function generateFormatTable(): Promise<void> {
    const images = await Promise.all(FORMAT_TABLE_IMAGES.map((n: string) => fetchImageBytes(WORD_RESOURCE_BASE + encodeURIComponent(n))));
    createFormatTableDocument(images);
}


export default class FormatTable extends SampleBase<{}, {}> {

    private generate = (): void => {
        generateFormatTable();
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
                                            <ButtonComponent
                                                id="wordFormatTableBtn"
                                                cssClass="e-btn"
                                                content="Generate Document"
                                                style={{ width: '150px', textTransform: 'capitalize' }}
                                                onClick={() => generateFormatTable()}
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
                <p>This sample demonstrates how to format the tables in the Word document using JavaScript Word Library.</p>
            </div>
            <div id="description">
                <p>This sample creates a Word document with formatted tables: a table with cell spacing and borders, a nested table, and a table containing images.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Cell spacing, padding and borders</strong> — configure through <code>tableFormat</code>.</li>
                    <li><strong>Nested tables</strong> — add a table inside a cell.</li>
                    <li><strong>Auto fit</strong> — fit to content, window or fixed column width.</li>
                    <li><strong>Images in cells</strong> — insert pictures with vertical alignment and shading.</li>
                </ul>
                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables">Working with Tables</a></li>
                </ul>
            </div>
        </div>
        );
    }
}
