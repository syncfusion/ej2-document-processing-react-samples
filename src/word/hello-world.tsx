import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import {
    Paragraph,
    BuiltInStyle,
    BorderStyle,
    Color,

    HorizontalOrigin,
    ParagraphAlignment,
    ParagraphStyle,
    TextWrappingStyle,
    VerticalOrigin,
    WordDocument
} from '@syncfusion/ej2-docx';

const MOUNTAIN_200_URL = 'https://document.syncfusion.com/content/word-resources/Mountain-200.png';

const MOUNTAIN_300_URL = 'https://document.syncfusion.com/content/word-resources/Mountain-300.png';

const ROAD_550_URL = 'https://document.syncfusion.com/content/word-resources/Road-550-W.png';

async function fetchImageBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
    }
    return new Uint8Array(await response.arrayBuffer());
}

async function generateHelloWorld(): Promise<void> {
    // Load images first, so document is only built when images are guaranteed available
    const mountain200 = await fetchImageBytes(MOUNTAIN_200_URL);
    const mountain300 = await fetchImageBytes(MOUNTAIN_300_URL);
    const road550 = await fetchImageBytes(ROAD_550_URL);

    const doc = WordDocument.create();
    const section = doc.sections[0];

    // Page setup
    section.pageSetup.margins.all = 74;
    section.pageSetup.pageSize.width = 614;
    section.pageSetup.pageSize.height = 794;

    // Normal style
    let style = doc.styles.getStyle('Normal') as ParagraphStyle;
    style.characterFormat.fontName = 'Calibri';
    style.characterFormat.fontSize = 11;
    style.paragraphFormat.beforeSpacing = 2;
    style.paragraphFormat.afterSpacing = 10;
    style.paragraphFormat.lineSpacing = 13.8;

    // Title
    let paragraph = section.body.paragraphs[0];
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;

    // Heading 1 style
    style = doc.styles.getStyle('Heading1') as ParagraphStyle;
    style.characterFormat.fontName = 'Calibri Light';
    style.characterFormat.fontSize = 16;
    style.characterFormat.textColor = Color.RoyalBlue;
    style.paragraphFormat.beforeSpacing = 12;
    style.paragraphFormat.afterSpacing = 10;
    style.paragraphFormat.keepLines = true;
    style.paragraphFormat.keepFollow = true;
    style.paragraphFormat.outlineLevel = 1;

    let textRange = paragraph.appendText('Adventure Works Cycles');
    textRange.characterFormat.fontSize = 18;
    textRange.characterFormat.fontName = 'Calibri';

    // Description paragraph 1
    paragraph = section.body.appendParagraph();
    paragraph.paragraphFormat.firstLineIndent = 38;
    paragraph.breakCharacterFormat.fontSize = 12;
    textRange = paragraph.appendText('Adventure Works Cycles, the fictitious company on which the AdventureWorks sample databases are based, is a large, multinational manufacturing company. The company manufactures and sells metal and composite bicycles to North American, European and Asian commercial markets. While its base operation is in Bothell, Washington with 290 employees, several regional sales teams are located throughout their market base.');
    textRange.characterFormat.fontSize = 12;

    // Description paragraph 2
    paragraph = section.body.appendParagraph();
    paragraph.paragraphFormat.firstLineIndent = 38;
    paragraph.breakCharacterFormat.fontSize = 12;
    textRange = paragraph.appendText('In 2000, AdventureWorks Cycles bought a small manufacturing plant, Importadores Neptuno, located in Mexico. Importadores Neptuno manufactures several critical subcomponents for the AdventureWorks Cycles product line. These subcomponents are shipped to the Bothell location for final product assembly. In 2001, Importadores Neptuno became the sole manufacturer and distributor of the touring bicycle product group.');
    textRange.characterFormat.fontSize = 12;

    // Product Overview heading
    paragraph = section.body.appendParagraph();
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Left;
    textRange = paragraph.appendText('Product Overview');
    textRange.characterFormat.fontSize = 16;
    textRange.characterFormat.fontName = 'Calibri';

    // Table
    const table = section.body.appendTable();
    table.resetCells(3, 2);
    table.tableFormat.borders.borderType = BorderStyle.None;
    table.tableFormat.isAutoResized = true;

    // Row 1 Column 1 - Image
    paragraph = table.rows[0].cells[0].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.breakCharacterFormat.fontSize = 12;

    let picture = paragraph.appendImage(mountain200, { width: 150, height: 100 });
    picture.textWrappingStyle = TextWrappingStyle.TopAndBottom;
    picture.verticalOrigin = VerticalOrigin.Paragraph;
    picture.verticalPosition = 4.5;
    picture.horizontalOrigin = HorizontalOrigin.Column;
    picture.horizontalPosition = -2.15;

    // Row 1 Column 2
    paragraph = table.rows[0].cells[1].appendParagraph();
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.appendText('Mountain-200');

    paragraph = table.rows[0].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Product No: BK-M68B-38');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[0].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Size: 38');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[0].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Weight: 25');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[0].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Price: $2,294.99');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    // Row 2 Column 1
    paragraph = table.rows[1].cells[0].appendParagraph();
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.appendText('Mountain-300');

    paragraph = table.rows[1].cells[0].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Product No: BK-M47B-38');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[1].cells[0].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Size: 35');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[1].cells[0].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Weight: 22');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[1].cells[0].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Price: $1,079.99');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    // Row 2 Column 2 - Image
    paragraph = table.rows[1].cells[1].appendParagraph();
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.lineSpacing = 12;

    picture = paragraph.appendImage(mountain300, { width: 150, height: 100 });
    picture.textWrappingStyle = TextWrappingStyle.TopAndBottom;
    picture.verticalOrigin = VerticalOrigin.Paragraph;
    picture.verticalPosition = 8.2;
    picture.horizontalOrigin = HorizontalOrigin.Column;
    picture.horizontalPosition = -14.95;

    // Row 3 Column 1 - Image
    paragraph = table.rows[2].cells[0].appendParagraph();
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.lineSpacing = 12;

    picture = paragraph.appendImage(road550, { width: 150, height: 100 });
    picture.textWrappingStyle = TextWrappingStyle.TopAndBottom;
    picture.verticalOrigin = VerticalOrigin.Paragraph;
    picture.verticalPosition = 3.75;
    picture.horizontalOrigin = HorizontalOrigin.Column;
    picture.horizontalPosition = -5;

    // Row 3 Column 2
    paragraph = table.rows[2].cells[1].appendParagraph();
    paragraph.applyStyle(BuiltInStyle.Heading1);
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.appendText('Road-150');

    paragraph = table.rows[2].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Product No: BK-R93R-44');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[2].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Size: 44');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[2].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Weight: 14');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    paragraph = table.rows[2].cells[1].appendParagraph();
    paragraph.paragraphFormat.afterSpacing = 0;
    paragraph.paragraphFormat.lineSpacing = 12;
    paragraph.breakCharacterFormat.fontSize = 12;
    paragraph.breakCharacterFormat.fontName = 'Times New Roman';

    textRange = paragraph.appendText('Price: $3,578.27');
    textRange.characterFormat.fontSize = 12;
    textRange.characterFormat.fontName = 'Times New Roman';

    // Save document.
    doc.save('HelloWorld.docx');
}

export default class HelloWorld extends SampleBase<{}, {}> {
    private generate = async (): Promise<void> => {
        await generateHelloWorld();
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
                                                    id="wordGettingStartedBtn"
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
                    <p>This sample demonstrates how to create a simple Word document with text, image and table using Syncfusion JavaScript Word Library.</p>
                </div>
                <div id="description">
                    <p>This sample demonstrates how to create a simple Word document with text, image and table using Syncfusion JavaScript Word Library.</p>
                    <p><strong>Key Features</strong></p>
                    <ul>
						<li><strong>Document and page setup</strong> — create a document and set section margins and page size.</li>
						<li><strong>Styles</strong> — update the Normal style and add a Heading 1 paragraph style.</li>
						<li><strong>Paragraphs</strong> — add body paragraphs and texts.</li>
						<li><strong>Tables and images</strong> — build a borderless table and insert product pictures with <code>paragraph.appendImage</code>.</li>
					</ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
						<li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/getting-started">Getting Started</a></li>
						<li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-word-document">Working with Word Document</a></li>
						<li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-paragraph">Working with Paragraph</a></li>
						<li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables">Working with Tables</a></li>
						<li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-images">Working with Images</a></li>
					</ul>
                </div>
            </div>
        );
    }
}
