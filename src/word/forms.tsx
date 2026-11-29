import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TableCellVerticalAlignment, ParagraphAlignment, BorderStyle, Color, TextFormFieldType, WordDocument } from '@syncfusion/ej2-docx';

async function generateForms(): Promise<void> {
    let response = await fetch('https://document.syncfusion.com/content/word-resources/Image.jpg', { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to fetch image: ' + response.status + ' ' + response.statusText);
    }
    let imageBytes = new Uint8Array(await response.arrayBuffer());
    let doc = WordDocument.create();

    // Get last section in the document.
    let section = doc.lastSection;

    section.pageSetup.margins.all = 30;
    section.pageSetup.pageSize.width = 600;
    section.pageSetup.pageSize.height = 600;

    let table = section.body.appendTable();
    table.resetCells(1, 2);

    let row = table.rows[0];
    row.height = 25;

    let cellPara = row.cells[0].appendParagraph();

    let picture = cellPara.appendImage(imageBytes);
    picture.height = 80;
    picture.width = 180;

    cellPara = row.cells[1].appendParagraph();

    row.cells[1].cellFormat.verticalAlignment = TableCellVerticalAlignment.Center;
    row.cells[1].cellFormat.backColor = '#ADD7FF';

    let txt = cellPara.appendText('Job Application Form');
    cellPara.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;

    txt.characterFormat.bold = true;
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 18;

    row.cells[0].width = 200;
    row.cells[1].width = 300;

    row.cells[1].cellFormat.borders.borderType = BorderStyle.Single;

    /* General Information */

    table = section.body.appendTable();
    table.tableFormat.paddings.all = 5.4;
    table.resetCells(2, 1);

    row = table.rows[0];
    row.height = 20;
    row.cells[0].width = 500;

    cellPara = row.cells[0].appendParagraph();

    row.cells[0].cellFormat.borders.borderType = BorderStyle.Thick;
    row.cells[0].cellFormat.borders.color = '#9BCDFF';
    row.cells[0].cellFormat.backColor = '#C6E3FF';
    row.cells[0].cellFormat.verticalAlignment = TableCellVerticalAlignment.Center;

    txt = cellPara.appendText(' General Information');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.bold = true;
    txt.characterFormat.fontSize = 11;

    row = table.rows[1];
    row.cells[0].width = 500;
    row.cells[0].cellFormat.borders.borderType = BorderStyle.Single;
    row.cells[0].cellFormat.borders.color = '#9BCDFF';
    row.cells[0].cellFormat.backColor = '#DEEFFF';

    cellPara = row.cells[0].appendParagraph();
    txt = cellPara.appendText(' Full Name: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    let txtField = cellPara.appendTextFormField('John');
    txtField.textRange.characterFormat.textColor = Color.MidnightBlue;
    txtField.textRange.characterFormat.fontName = 'Arial';
    txtField.textRange.characterFormat.fontSize = 11;

    cellPara = row.cells[0].appendParagraph();
    txt = cellPara.appendText(' Birth Date: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    txtField = cellPara.appendTextFormField('BirthDayField', new Date().toLocaleDateString());

    txtField.stringFormat = 'M/d/yyyy';
    txtField.type = TextFormFieldType.DateText;

    txtField.textRange.characterFormat.textColor = Color.MidnightBlue;
    txtField.textRange.characterFormat.fontName = 'Arial';
    txtField.textRange.characterFormat.fontSize = 11;

    txtField.characterFormat.textColor = Color.MidnightBlue;
    txtField.characterFormat.fontName = 'Arial';
    txtField.characterFormat.fontSize = 11;

    cellPara = row.cells[0].appendParagraph();
    txt = cellPara.appendText(' Address: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    txtField = cellPara.appendTextFormField('221b Baker Street');
    txtField.type = TextFormFieldType.RegularText;

    txtField.textRange.characterFormat.textColor = Color.MidnightBlue;
    txtField.textRange.characterFormat.fontName = 'Arial';
    txtField.textRange.characterFormat.fontSize = 11;

    cellPara = row.cells[0].appendParagraph();
    txt = cellPara.appendText(' Phone: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    txtField = cellPara.appendTextFormField('(206)555-3412');

    txtField.textRange.characterFormat.textColor = Color.MidnightBlue;
    txtField.textRange.characterFormat.fontName = 'Arial';
    txtField.textRange.characterFormat.fontSize = 11;

    cellPara = row.cells[0].appendParagraph();
    txt = cellPara.appendText(' Email: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    txtField = cellPara.appendTextFormField('John@company.com');

    txtField.textRange.characterFormat.textColor = Color.MidnightBlue;
    txtField.textRange.characterFormat.fontName = 'Arial';
    txtField.textRange.characterFormat.fontSize = 11;

    /* Educational Qualification */

    table = section.body.appendTable();
    table.resetCells(2, 1);
    table.tableFormat.paddings.all = 5.4;

    row = table.rows[0];
    row.height = 20;
    row.cells[0].width = 500;

    cellPara = row.cells[0].appendParagraph();

    row.cells[0].cellFormat.borders.borderType = BorderStyle.Thick;
    row.cells[0].cellFormat.borders.color = '#9BCDFF';
    row.cells[0].cellFormat.backColor = '#C6E3FF';
    row.cells[0].cellFormat.verticalAlignment = TableCellVerticalAlignment.Center;

    txt = cellPara.appendText(' Educational Qualification');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.bold = true;
    txt.characterFormat.fontSize = 11;

    row = table.rows[1];
    cellPara = row.cells[0].appendParagraph();

    row.cells[0].width = 500;
    row.cells[0].cellFormat.borders.borderType = BorderStyle.Single;
    row.cells[0].cellFormat.borders.color = '#9BCDFF';
    row.cells[0].cellFormat.backColor = '#DEEFFF';

    txt = cellPara.appendText(' Type: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    let dropField = cellPara.appendDropDownFormField();

    dropField.dropDownItems.add('Higher');
    dropField.dropDownItems.add('Vocational');
    dropField.dropDownItems.add('Universal');

    cellPara = row.cells[0].appendParagraph();

    txt = cellPara.appendText(' Institution: ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    txtField = cellPara.appendTextFormField('Michigan University');

    txtField.textRange.characterFormat.textColor = Color.MidnightBlue;
    txtField.textRange.characterFormat.fontName = 'Arial';
    txtField.characterFormat.fontSize = 11;

    cellPara = row.cells[0].appendParagraph();

    txt = cellPara.appendText(' Programming Languages:');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 11;

    cellPara = row.cells[0].appendParagraph();

    txt = cellPara.appendText('     C#:          ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 9;

    dropField = cellPara.appendDropDownFormField();

    dropField.dropDownItems.add('Perfect');
    dropField.dropDownItems.add('Good');
    dropField.dropDownItems.add('Excellent');

    cellPara = row.cells[0].appendParagraph();

    txt = cellPara.appendText('     VB:          ');
    txt.characterFormat.fontName = 'Arial';
    txt.characterFormat.fontSize = 9;

    dropField = cellPara.appendDropDownFormField();

    dropField.dropDownItems.add('Perfect');
    dropField.dropDownItems.add('Good');
    dropField.dropDownItems.add('Excellent');

    doc.save('Forms.docx');
}


export default class Forms extends SampleBase<{}, {}> {

    private generate = (): void => {
        generateForms();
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
                                                id="wordFormsBtn"
                                                cssClass="e-btn"
                                                content="Generate Document"
                                                style={{ width: '150px', textTransform: 'capitalize' }}
                                                onClick={() => generateForms()}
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
                <p>This sample demonstrates how to create a simple job application form and fill the form using the Syncfusion JavaScript Library.</p>
            </div>
            <div id="description">
                <p>This sample creates a job application form in a Word document with text, date and drop-down form fields using the Syncfusion JavaScript Word Library.</p>
                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>appendTextFormField</strong> — add regular text and date form fields with default values.</li>
                    <li><strong>appendDropDownFormField</strong> — add drop-down form fields with a list of items.</li>
                    <li><strong>Tables and images</strong> — lay out the form using formatted tables and a logo image.</li>
                </ul>
            </div>
        </div>
        );
    }
}
