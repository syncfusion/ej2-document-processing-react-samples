import * as React from 'react';
import { updateSampleSection } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { WordDocument, Paragraph, Table, Color, Break, BreakType, TextRange, ContentControlListItem, InlineContentControl, BlockContentControl } from '@syncfusion/ej2-docx';

// Collections may be exposed as arrays or as list objects with toArray().
const toList = (c: any): any[] => Array.isArray(c) ? c : c.toArray();

async function generate(): Promise<void> {
    const res = await fetch('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', { cache: 'no-cache' });
    if (!res.ok) {
        throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);
    }
    const document = WordDocument.load(new Uint8Array(await res.arrayBuffer()));
    const body: any = toList(document.sections[0].body.items);
    const day = 86400000, today = new Date();
    const formatted: TextRange[] = [];

    // cell paragraph of table: table.rows[r].cells[c].items[0]
    const cellPara = (t: Table, r: number, c: number): any =>
        toList((toList(t.rows[r].cells[c].items)[0] as Paragraph).items);

    const table0 = body[0] as Table;   // Overall Status
    const para1 = toList((body[1] as Paragraph).items); // Date
    const table2 = body[2] as Table;   // Project details
    const table3 = body[3] as Table;   // Vision / Issues / Milestones
    const contact = body[5] as BlockContentControl;

    const setText = (cc: InlineContentControl, text: string): void => {
        const tr = toList(cc.paragraphItems)[0] as TextRange;
        tr.text = text;
        cc.contentControlProperties.lockContents = true;
        formatted.push(tr);
    };
    const setLines = (cc: InlineContentControl, lines: string[]): void => {
        cc.paragraphItems.clear();
        cc.contentControlProperties.multiline = true;
        for (let i = 0; i < lines.length; i++) {
            if (i > 0) { cc.paragraphItems.add(new Break(BreakType.LineBreak)); }
            const tr = new TextRange(document);
            cc.paragraphItems.add(tr);
            tr.text = lines[i];
            formatted.push(tr);
        }
        cc.contentControlProperties.lockContents = true;
    };
    const addItems = (cc: InlineContentControl, names: string[]): void => {
        for (let i = 0; i < names.length; i++) {
            const li = new ContentControlListItem();
            li.displayText = names[i];
            li.value = String(i + 2);
            cc.contentControlProperties.contentControlListItems.add(li);
        }
    };

    // Status: table0 row0 cell1, items [cc, text, cc(Status), text]
    const status = cellPara(table0, 0, 1)[2] as InlineContentControl;
    setText(status, 'In-Progress');
    addItems(status, ['Testing', 'Review', 'Completed']);

    // ReportDate: last item of paragraph 1
    setText(para1[para1.length - 1] as InlineContentControl, today.toLocaleDateString());

    // Project details table
    setText(cellPara(table2, 0, 1)[0], 'Website for Adventure works cycle'); // ProjectName
    setText(cellPara(table2, 0, 3)[0], 'Nancy Davolio');                     // ProjectManager
    setText(cellPara(table2, 1, 1)[0], '10');                                // TeamSize
    setText(cellPara(table2, 1, 3)[0], 'Adventure Works Cycle');             // TeamName
    const csharp = cellPara(table2, 2, 1)[0] as InlineContentControl;        // C# checkbox
    csharp.contentControlProperties.lockContents = true;
    csharp.contentControlProperties.isChecked = true;
    const platform = cellPara(table2, 2, 3)[0] as InlineContentControl;      // Platform
    setText(platform, 'ASP.NET');
    addItems(platform, ['ASP.NET MVC', 'ASP.NET Core', 'Blazor']);
    setText(cellPara(table2, 3, 1)[0], new Date(today.getTime() - 6 * day).toLocaleDateString()); // StartDate
    setText(cellPara(table2, 3, 3)[1], new Date(today.getTime() - 1 * day).toLocaleDateString()); // EndDate

    // Vision / Issues / Milestones table (cell 1: [space text, cc])
    setText(cellPara(table3, 0, 1)[1], 'Launch a website on ' +
        new Date(today.getTime() + 50 * day).toLocaleDateString() +
        ' that allows customers to purchase products online and reflects Adventure Works Cycle ' +
        'having the highest quality and the best products in its category.');
    setText(cellPara(table3, 1, 1)[1], 'By the end of next month, if we do not have a finalized product image, ' +
        'we will not be able to meet our deployment deadline.');
    setLines(cellPara(table3, 2, 1)[1], ['Framed the basic structure of website.', ' Applied for design review.']);
    setLines(cellPara(table3, 3, 1)[1], ['Prepare design files for development.',
        ' Start development - Sprint 1 (Homepage & Product Detail Page).']);
    setLines(cellPara(table3, 4, 1)[1], [
        new Date(today.getTime() + 15 * day).toLocaleDateString() + ' : Design Approval',
        ' ' + new Date(today.getTime() + 30 * day).toLocaleDateString() + ' : Development Begins',
        ' ' + new Date(today.getTime() + 45 * day).toLocaleDateString() + ' : Deployment']);

    // Block content control
    contact.contentControlProperties.lockContents = true;

    for (let f = 0; f < formatted.length; f++) {
        formatted[f].characterFormat.fontName = 'Century Gothic';
        formatted[f].characterFormat.fontSize = 12;
        formatted[f].characterFormat.textColor = Color.Black;
    }

    document.save('FormFillingAndProtection.docx');
}

function downloadTemplate(url: string, fileName: string): void {
    fetch(url, { cache: 'no-cache' })
        .then((res: Response) => {
            if (!res.ok) { throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText); }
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
        .catch((err: Error) => { console.error('View Template failed:', err); });
}

const FormFillingAndProtectionFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();
    }, []);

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
                                                id="wordViewTemplateFormFillingBtn"
                                                cssClass="e-btn"
                                                content="View Template"
                                                style={{ width: '150px', textTransform: 'capitalize' }}
                                                onClick={() => downloadTemplate('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', 'ContentControlTemplate.docx')}
                                            />
                                            <ButtonComponent
                                                id="wordFormFillingBtn"
                                                cssClass="e-btn"
                                                content="Generate Document"
                                                style={{ marginLeft: '10px', width: '150px', textTransform: 'capitalize' }}
                                                onClick={() => { generate().catch((err: Error) => { console.error('Generate DOCX failed:', err); }); }}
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
                <p>This sample demonstrates how to fill a form and protect the content controls in an existing Word document using the Syncfusion JavaScript Library.</p>
            </div>
            <div id="description">
                <p>This sample loads a Word template that contains content controls, fills the text, date, drop-down and check box content controls with data, and locks their contents to protect them from editing, then downloads the updated DOCX document using the Syncfusion JavaScript Word Library.</p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Fill content controls</strong> — set the text of inline content controls in tables and paragraphs.</li>
                    <li><strong>Drop-down and check box</strong> — add list items to a drop-down content control and check a check box content control.</li>
                    <li><strong>Protect content</strong> — set <code>lockContents</code> on inline and block content controls.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-content-controls">Working with Content Controls</a></li>
                </ul>
            </div>
        </div>
    );
};

export default FormFillingAndProtectionFunctional;
