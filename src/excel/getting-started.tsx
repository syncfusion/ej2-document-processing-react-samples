import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { BorderStyle, Workbook, Border } from '@syncfusion/ej2-xlsx';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

function downloadWorkbook(workbook: Workbook, fileName: string): void {
    workbook.save().then((bytes: Uint8Array): void => {
        const blob = new Blob([bytes.slice().buffer as ArrayBuffer], { type: XLSX_MIME });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    });
}

async function fetchBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status} ${response.statusText}`);
    return new Uint8Array(await response.arrayBuffer());
}

async function fetchImageBytes(url: string): Promise<Uint8Array> {
    return fetchBytes(url);
}

function thinEdge(): Border['left'] { return { style: BorderStyle.Thin, color: { rgb: 'B4C6E7' } }; }
function boxBorder(): Border { return { left: thinEdge(), right: thinEdge(), top: thinEdge(), bottom: thinEdge() }; }

export async function generateGettingStarted(): Promise<void> {
    const imageBytes = await fetchImageBytes('https://document.syncfusion.com/content/excel-resources/AdventureCycle.jpg');
    const workbook = Workbook.create(); const sheet = workbook.activeSheet; const accent = '0070C0'; const lightBand = 'DEEAF6'; const grayText = '595959';
    sheet.isGridLinesVisible = false; for (let column = 1; column <= 4; column++) sheet.setColumnWidth(column, 30); sheet.setRowHeight(2, 40); sheet.setRowHeight(9, 24); sheet.range('A2:D2').merge();
    sheet.cell('A2').value = 'EXPENSE REPORT'; sheet.cell('A2').style = { font: { name: 'Verdana', bold: true, size: 28, color: { rgb: accent } }, alignment: { horizontal: 'center', vertical: 'center' } }; sheet.addImage(imageBytes, 4, 3, 223, 72);
    sheet.cell('A4').value = 'Employee'; sheet.cell('B4').value = 'Roger Federer'; sheet.cell('A5').value = 'Department'; sheet.cell('B5').value = 'Administration';
    for (let row = 4; row <= 7; row++) for (let column = 1; column <= 2; column++) sheet.cell(row, column).style = { font: { name: 'Verdana', bold: column === 1, size: 11, color: { rgb: column === 1 ? grayText : '404040' } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: lightBand } }, alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
    sheet.cell('A6').value = 'Week Ending'; sheet.cell('B6').dateTime = new Date(2012, 9, 20); sheet.cell('B6').numberFormat = 'm/d/yyyy'; sheet.cell('A7').value = 'Mileage Rate'; sheet.cell('B7').number = 0.70; sheet.cell('B7').numberFormat = '$#,##0.00';
    for (let row = 9; row <= 20; row++) for (let column = 1; column <= 4; column++) { const banded = row > 9 && (row - 9) % 2 === 0; sheet.cell(row, column).style = { font: { name: 'Verdana', size: 11, color: { rgb: grayText } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: banded ? 'F2F7FC' : 'FFFFFF' } }, border: boxBorder(), alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } }; }
    ['Expenses', 'Day 1', 'Day 2', 'Day 3'].forEach((value, index) => sheet.cell(9, index + 1).value = value); for (let column = 1; column <= 4; column++) sheet.cell(9, column).style = { font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: accent } }, border: boxBorder(), alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
    ['Miles Driven', 'Miles Reimbursement', 'Parking and Tolls', 'Auto Rental', 'Lodging', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Others', 'Total'].forEach((value, index) => sheet.cell(10 + index, 1).value = value);
    const days = [[100, 0, 0, 0, 9, 12, 13, 9.5, 0], [145, 15, 0, 45, 9, 12, 15, 7, 0], [113, 17, 8, 45, 7, 11, 16, 7, 5]];
    days.forEach((values, dayIndex) => { const column = dayIndex + 2; const letter = String.fromCharCode(64 + column); sheet.cell(10, column).number = values[0]; sheet.cell(11, column).formula = `=(B7*${letter}10)`; for (let index = 1; index < values.length; index++) sheet.cell(11 + index, column).number = values[index]; sheet.cell(20, column).formula = `=SUM(${letter}11:${letter}19)`; for (let row = 11; row <= 20; row++) sheet.cell(row, column).numberFormat = '$#,##0.00'; });
    for (let column = 1; column <= 4; column++) sheet.cell(20, column).style = { font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } }, fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: accent } }, border: { left: { style: BorderStyle.Thin, color: { rgb: accent } }, right: { style: BorderStyle.Thin, color: { rgb: accent } }, top: { style: BorderStyle.Medium, color: { rgb: accent } }, bottom: { style: BorderStyle.Medium, color: { rgb: accent } } }, alignment: { horizontal: column === 1 ? 'left' : 'right', vertical: 'center' } };
    downloadWorkbook(workbook, 'GettingStarted.xlsx');
}

export default class GettingStarted extends SampleBase<{}, {}> {
    private generate = (): void => {
        void generateGettingStarted();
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
                                            <td>Click the button to view an expense report workbook generated by the React XLSX Library. Please note that Microsoft Excel or an equivalent application is required to view the generated workbook.</td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="gettingstartedbtn"
                                                    cssClass="e-btn"
                                                    content="Generate Excel"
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
                    <p>This sample creates an expense report workbook from scratch using the React XLSX library.</p>
                </div>
                <div id="description">
                    <p>This sample shows how to create an Excel workbook, add worksheets, and fill cells with data and formulas. It also covers cell styling and saving the completed workbook as an XLSX file.</p>
                    <p>
                        <strong>Key Features</strong>
                    </p>
                    <ul>
                        <li>Create and edit Excel workbooks.</li>
                        <li>Add and manage worksheets.</li>
                        <li>Set cell values and formulas.</li>
                        <li>Apply styles to individual cells.</li>
                        <li>Save workbooks as XLSX files.</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/overview">Overview</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/worksheets">Worksheets</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}
