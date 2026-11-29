import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { BorderStyle, Workbook, Border, CellStyle } from '@syncfusion/ej2-xlsx';

const XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

type BorderEdge = Border['left'];

function solidFill(rgb: string): CellStyle['fill'] {
    return { type: 'pattern', patternType: 'solid', fgColor: { rgb } };
}

function downloadBytes(bytes: Uint8Array, fileName: string): void {
    const blob = new Blob([bytes.slice().buffer as ArrayBuffer], { type: XLSX_MIME });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}

function columnName(column: number): string {
    let name = '';
    while (column > 0) {
        const remainder = (column - 1) % 26;
        name = String.fromCharCode(65 + remainder) + name;
        column = Math.floor((column - 1) / 26);
    }
    return name;
}

/* --------------------------- Attendance Tracker -------------------------- */

const ATTENDANCE_EMPLOYEES: string[] = [
    'Maria Anders', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund',
    'Hanna Moos', 'Frederique Citeaux', 'Martin Sommer', 'Laurence Lebihan', 'Elizabeth Lincoln',
    'Victoria Ashworth', 'Patricio Simpson', 'Francisco Chang', 'Yang Wang', 'Pedro Afonso',
    'Elizabeth Brown', 'Steve Rogers', 'Ann Devon', 'Philip Cramer', 'Daniel Tonini',
    'Annette Roulet', 'John Smith', 'Maria Larsson', 'Howard Stark', 'Peter Franken',
    'Aria Cruz', 'Philip Gary', 'Fran Willamson', 'Howard Snyde', 'Mario Pontes'
];
const ATTENDANCE_SUPERVISORS: string[] = ['Mary Saveley', 'Liz Nixon', 'Liu Wong', 'Michael Holz'];
const WEEKDAY_STATUSES: string[] = ['P', 'L', 'P', 'A', 'P'];
const STATUS_FORMATS: { status: string; color: string }[] = [
    { status: 'L', color: 'FDA75C' },
    { status: 'A', color: 'FF697C' },
    { status: 'P', color: '43E979' },
    { status: 'WE', color: 'F0F0F0' }
];

function attendanceBorder(color: string): Border {
    const edge: BorderEdge = { style: BorderStyle.Thin, color: { rgb: color } };
    return { left: edge, right: edge, top: edge, bottom: edge };
}

export async function generateAttendanceTracker(): Promise<void> {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayColumn = 8;
    const lastColumn = 7 + daysInMonth;
    const lastDayColumnName = columnName(lastColumn);
    const lastEmployeeRow = ATTENDANCE_EMPLOYEES.length + 1;
    const randomItem = (items: string[]): string => items[Math.floor(Math.random() * items.length)];

    const workbook = Workbook.create();
    const sheet = workbook.activeSheet;
    sheet.isGridLinesVisible = false;
    sheet.name = `${today.toLocaleString('en-US', { month: 'short' })}-${year}`;

    const headers = ['Employee Name', 'Supervisor', 'Present Count', 'Leave Count', 'Absent Count', 'Unplanned %', 'Planned %'];
    headers.forEach((header: string, index: number): void => {
        sheet.cell(1, index + 1).value = header;
    });
    for (let day = 1; day <= daysInMonth; day++) {
        sheet.cell(1, firstDayColumn + day - 1).value = day;
    }

    ATTENDANCE_EMPLOYEES.forEach((employee: string, index: number): void => {
        const row = index + 2;
        sheet.cell(row, 1).value = employee;
        sheet.cell(row, 2).value = randomItem(ATTENDANCE_SUPERVISORS);
        for (let day = 1; day <= daysInMonth; day++) {
            const weekday = new Date(year, month, day).getDay();
            sheet.cell(row, firstDayColumn + day - 1).value = weekday === 0 || weekday === 6 ? 'WE' : randomItem(WEEKDAY_STATUSES);
        }

        const dayRange = `H${row}:${lastDayColumnName}${row}`;
        sheet.cell(row, 3).formula = `=COUNTIF(${dayRange},"P")`;
        sheet.cell(row, 4).formula = `=COUNTIF(${dayRange},"L")`;
        sheet.cell(row, 5).formula = `=COUNTIF(${dayRange},"A")`;
        sheet.cell(row, 6).formula = `=IFERROR(E${row}/(C${row}+D${row}+E${row}),0)`;
        sheet.cell(row, 7).formula = `=IFERROR(D${row}/(C${row}+D${row}+E${row}),0)`;
    });

    // Drop-down list and status colors for the daily cells.
    const attendanceRange = `H2:${lastDayColumnName}${lastEmployeeRow}`;
    const validation = sheet.dataValidations.add(attendanceRange);
    validation.type = 'list';
    validation.firstFormula = '"P,A,L,WE"';
    validation.showListDropdown = true;

    for (const statusFormat of STATUS_FORMATS) {
        const rule = sheet.conditionalFormats.add(attendanceRange);
        rule.type = 'cellIs';
        rule.operator = 'equal';
        rule.firstFormula = `"${statusFormat.status}"`;
        rule.format = { fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: statusFormat.color } } };
    }

    // Data bars for the summary columns.
    const dataBarColors = ['3DF28E', 'F24717', 'FF0A45', '8E8E8E', '3888FE'];
    for (let column = 3; column <= 7; column++) {
        const rule = sheet.conditionalFormats.add(`${columnName(column)}2:${columnName(column)}${lastEmployeeRow}`);
        rule.type = 'dataBar';
        if (rule.dataBar) {
            rule.dataBar.barColor = { rgb: dataBarColors[column - 3] };
        }
    }

    for (let column = 1; column <= lastColumn; column++) {
        sheet.setColumnWidth(column, column <= 2 ? 20 : column <= 7 ? 16 : 4);
    }
    sheet.setRowHeight(1, 24);
    for (let row = 2; row <= lastEmployeeRow; row++) {
        sheet.setRowHeight(row, 20);
    }

    // Styles are applied last so they sit on top of the values and formulas.
    for (let row = 2; row <= lastEmployeeRow; row++) {
        for (let column = 1; column <= lastColumn; column++) {
            const statusFormat = column >= firstDayColumn
                ? STATUS_FORMATS.find((item): boolean => item.status === sheet.cell(row, column).value)
                : undefined;
            sheet.cell(row, column).style = {
                font: { bold: true, color: { rgb: '404040' }, size: 12 },
                fill: solidFill(statusFormat ? statusFormat.color : 'FFFFFF'),
                border: column <= 7 ? attendanceBorder('BFBFBF') : attendanceBorder('FFFFFF'),
                alignment: { horizontal: column <= 2 ? 'left' : 'center', vertical: 'center', indent: column <= 2 ? 1 : 0 }
            };
        }
        sheet.cell(row, 6).numberFormat = '0.00 %';
        sheet.cell(row, 7).numberFormat = '0.00 %';
    }
    for (let column = 1; column <= lastColumn; column++) {
        sheet.cell(1, column).style = {
            font: { bold: true, color: { rgb: 'FFFFFF' }, size: 12 },
            fill: solidFill('3A3838'),
            border: attendanceBorder('BFBFBF'),
            alignment: { horizontal: column <= 7 ? 'left' : 'center', vertical: 'center', indent: column <= 7 ? 1 : 0 }
        };
    }

    downloadBytes(await workbook.save(), 'AttendanceTracker.xlsx');
}

interface AttendanceTrackerState {
    error: string;
}

export class AttendanceTracker extends SampleBase<{}, AttendanceTrackerState> {
    state: AttendanceTrackerState = { error: '' };

    private generate = (): void => {
        this.setState({ error: '' });
        generateAttendanceTracker().catch((error: unknown): void => {
            this.setState({ error: error instanceof Error ? error.message : 'Unable to generate the Excel workbook.' });
        });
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
                                            <td>Generate a monthly attendance tracker with employee summaries, daily attendance statuses, data validation, and conditional formatting. Microsoft Excel or an equivalent application is required to view the generated workbook.</td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="attendancetrackerbtn"
                                                    cssClass="e-btn"
                                                    content="Create Document"
                                                    style={{ width: '160px', textTransform: 'capitalize' }}
                                                    onClick={this.generate}
                                                />
                                                {this.state.error ? <span id="attendancetracker-error" role="alert" style={{ color: '#a4262c', marginLeft: '12px' }}>{this.state.error}</span> : null}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample creates an attendance tracker for the current month using the React Excel Library.</p>
                </div>
                <div id="description">
                    <p>The worksheet lists employees and supervisors alongside daily attendance statuses. It calculates present, leave, and absent counts and displays unplanned and planned leave percentages.</p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>Highlight present, absent, leave, and weekend statuses with conditional formatting.</li>
                        <li>Use a dropdown list to validate daily attendance entries.</li>
                        <li>Calculate attendance summaries with Excel formulas.</li>
                        <li>Visualize counts and percentages with data bars.</li>
                        <li>Generate a date column for each day of the current month.</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/conditional-formatting">Conditional Formatting</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/data-validation">Data Validation</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/formulas">Formulas</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}

export default AttendanceTracker;
