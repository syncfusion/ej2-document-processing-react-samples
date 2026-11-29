import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { BorderStyle, Workbook, ChartType, Border, CellStyle, Worksheet } from '@syncfusion/ej2-xlsx';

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

/* ----------------------------- Expense Report ---------------------------- */

const EXPENSE_CATEGORIES: string[] = [
    'Venue', 'Seating & Decor', 'Technical team', 'Performers',
    "Performer's transport", "Performer's stay", 'Marketing'
];
const EXPECTED_COSTS: number[] = [16250, 1600, 1000, 12400, 3000, 4500, 3000];
const ACTUAL_COSTS: number[] = [17500, 1828, 800, 14000, 2600, 4464, 2700];

function applyStyle(sheet: Worksheet, addresses: string[], style: CellStyle): void {
    for (const address of addresses) {
        sheet.cell(address).style = style;
    }
}

export async function generateExpenseReport(): Promise<void> {
    const headerFill = 'D9E1F2';
    const totalFill = '8EA9DB';
    const gridBorder = 'BFBFBF';

    const workbook = Workbook.create();
    const sheet = workbook.activeSheet;
    sheet.name = 'Budget';
    sheet.isGridLinesVisible = false;

    [19.86, 14.38, 12.98, 25, 8.82].forEach((width: number, index: number): void => {
        sheet.setColumnWidth(index + 1, width);
    });
    for (let row = 1; row <= 18; row++) {
        sheet.setRowHeight(row, 20.2);
    }
    sheet.setRowHeight(9, 53);

    // Header, body and total row styles.
    applyStyle(sheet, ['A10'], {
        font: { bold: true }, fill: solidFill(headerFill), alignment: { horizontal: 'left', vertical: 'center' }
    });
    applyStyle(sheet, ['B10', 'C10', 'D10'], {
        font: { bold: true }, fill: solidFill(headerFill), alignment: { horizontal: 'right', vertical: 'center' }
    });
    applyStyle(sheet, ['A11', 'A12', 'A13', 'A14', 'A15', 'A16', 'A17'], { alignment: { vertical: 'center' } });
    for (let row = 11; row <= 17; row++) {
        for (let column = 1; column <= 4; column++) {
            sheet.cell(row, column).style = {
                border: { bottom: { style: BorderStyle.Thin, color: { rgb: gridBorder } } }
            };
        }
    }
    applyStyle(sheet, ['A18', 'B18', 'C18', 'D18'], {
        font: { bold: true }, fill: solidFill(totalFill), alignment: { vertical: 'center' }
    });

    sheet.cell('A10').value = 'Category';
    sheet.cell('B10').value = 'Expected cost';
    sheet.cell('C10').value = 'Actual Cost';
    sheet.cell('D10').value = 'Difference';

    EXPENSE_CATEGORIES.forEach((category: string, index: number): void => {
        const row = index + 11;
        sheet.cell(row, 1).value = category;
        sheet.cell(row, 2).number = EXPECTED_COSTS[index];
        sheet.cell(row, 3).number = ACTUAL_COSTS[index];
        sheet.cell(row, 4).formula = `=IF(C${row}>B${row},C${row}-B${row},B${row}-C${row})`;
    });
    sheet.cell('A18').value = 'Total';
    sheet.cell('B18').formula = '=SUM(B11:B17)';
    sheet.cell('C18').formula = '=SUM(C11:C17)';
    sheet.cell('D18').formula = '=IF(C18>B18,C18-B18,B18-C18)';

    // Number formats are applied after styles so they are not overwritten.
    for (let row = 11; row <= 17; row++) {
        for (let column = 2; column <= 4; column++) {
            sheet.cell(row, column).numberFormat = '$#,###';
        }
    }
    ['D11', 'D12', 'D14', 'D18'].forEach((address: string): void => {
        sheet.cell(address).numberFormat = '[Red]($#,###)';
    });
    ['A18', 'B18', 'C18'].forEach((address: string): void => {
        sheet.cell(address).numberFormat = '$#,###';
    });

    // Pie chart of the expected costs.
    const chart = sheet.addChart(ChartType.Pie, 1, 1, 360, 190, 'Budget!$A$11:$B$17');
    chart.isSeriesInRows = false;
    chart.chartTitle = 'Event Expenses';
    chart.hasTitle = true;
    chart.chartTitleArea.bold = true;
    chart.chartTitleArea.size = 16;
    chart.chartArea.line.color = undefined;
    chart.chartArea.line.weightPt = undefined;

    downloadBytes(await workbook.save(), 'ExpenseReport.xlsx');
}

interface ExpenseReportState {
    error: string;
}

export class ExpenseReport extends SampleBase<{}, ExpenseReportState> {
    state: ExpenseReportState = { error: '' };

    private generate = (): void => {
        this.setState({ error: '' });
        generateExpenseReport().catch((error: unknown): void => {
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
                                            <td>Generate an event expense report with budget totals and a pie chart.</td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="expensereportbtn"
                                                    cssClass="e-btn"
                                                    content="Generate Excel"
                                                    style={{ width: '150px', textTransform: 'capitalize' }}
                                                    onClick={this.generate}
                                                />
                                                {this.state.error ? <span id="expensereport-error" role="alert" style={{ color: '#a4262c', marginLeft: '12px' }}>{this.state.error}</span> : null}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample creates an event expense report with budget comparisons and a pie chart.</p>
                </div>
                <div id="description">
                    <p>Compare expected and actual costs across seven event expense categories. The workbook calculates each difference and totals, formats the budget table, and visualizes expected costs in a pie chart.</p>
                </div>
            </div>
        );
    }
}

export default ExpenseReport;
