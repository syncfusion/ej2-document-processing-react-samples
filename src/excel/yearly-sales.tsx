import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { BorderStyle, Workbook, ChartFillType, ChartType, LegendPosition, TickMarkType, Border, CellStyle, Chart, Worksheet } from '@syncfusion/ej2-xlsx';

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

function applyStyle(sheet: Worksheet, addresses: string[], style: CellStyle): void {
    for (const address of addresses) {
        sheet.cell(address).style = style;
    }
}

/* ------------------------------ Yearly Sales ----------------------------- */

const MONTHS: string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const INTERNET_SALES: number[] = [226170, 212259, 181079, 188809, 198195, 235524, 185786, 196745, 164897, 175673, 212896, 325634];
const RESELLER_SALES: number[] = [170234, 189456, 168795, 143567, 163567, 163546, 143787, 149898, 153784, 164289, 172453, 223430];
const UNIT_PRICES: number[] = [202, 204, 191, 223, 203, 185, 198, 196, 220, 218, 299, 185];
const CUSTOMERS: number[] = [1861, 1522, 1410, 1488, 1781, 2155, 1657, 1767, 1448, 1556, 1928, 2956];
const KPI_COLORS: string[] = ['9BC2E6', 'F4B084', 'FFD966', 'A9D08E'];
const SALES_GRID_COLOR = 'BFBFBF';
const SALES_GRAY_TEXT = '7F7F7F';
const CHART_COLUMN_WIDTHS: number[] = [3.44, 11, 11, 0.92, 11, 11, 3.44];

function salesEdge(): BorderEdge {
    return { style: BorderStyle.Thin, color: { rgb: SALES_GRID_COLOR } };
}

function applyCardStyle(sheet: Worksheet, addresses: string[], color: string, label: boolean, numberFormat?: string): void {
    // Label cards have a bottom border, value cards have a top border.
    const border: Border = label
        ? { left: salesEdge(), right: salesEdge(), bottom: salesEdge() }
        : { left: salesEdge(), right: salesEdge(), top: salesEdge() };
    applyStyle(sheet, addresses, {
        font: label ? { color: { rgb: SALES_GRAY_TEXT } } : { size: 18, bold: true },
        fill: solidFill(color),
        alignment: { horizontal: 'center', vertical: 'center' },
        border
    });
    if (numberFormat) {
        for (const address of addresses) {
            sheet.cell(address).numberFormat = numberFormat;
        }
    }
}

function columnWidthInPoints(widthChars: number): number {
    const widthPixels = Math.floor(((256 * widthChars + Math.floor(128 / 7)) / 256) * 7);
    return widthPixels * 0.75;
}

function addMonthlyChart(sheet: Worksheet, type: ChartType, startRow: number, endRow: number, dataRange: string): Chart {
    const chartWidth = CHART_COLUMN_WIDTHS.reduce((width: number, columnWidth: number): number => width + columnWidthInPoints(columnWidth), 0);
    const chartHeight = (endRow - startRow - 2) * 15;
    return sheet.addChart(type, startRow, 1, chartWidth, chartHeight, dataRange);
}

function populateSalesData(dataSheet: Worksheet): void {
    dataSheet.setColumnWidth(2, 23);
    dataSheet.setColumnWidth(3, 23);
    dataSheet.setColumnWidth(4, 10);
    dataSheet.setColumnWidth(5, 10);

    ['Months', 'Internet Sales Amount', 'Reseller Sales Amount', 'Unit Price', 'Customers'].forEach((header: string, index: number): void => {
        dataSheet.cell(1, index + 1).value = header;
    });
    MONTHS.forEach((month: string, index: number): void => {
        const row = index + 2;
        dataSheet.cell(row, 1).value = month;
        dataSheet.cell(row, 2).number = INTERNET_SALES[index];
        dataSheet.cell(row, 3).number = RESELLER_SALES[index];
        dataSheet.cell(row, 4).number = UNIT_PRICES[index];
        dataSheet.cell(row, 5).number = CUSTOMERS[index];
    });

    dataSheet.cell('A14').value = 'Total';
    dataSheet.cell('B14').formula = '=SUM(B2:B13)';
    dataSheet.cell('C14').formula = '=SUM(C2:C13)';
    dataSheet.cell('D14').formula = '=AVERAGE(D2:D13)';
    dataSheet.cell('E14').formula = '=SUM(E2:E13)';

    dataSheet.cell('B17').value = '2018 Sales';
    dataSheet.cell('C17').number = 3845634;
    dataSheet.cell('B18').value = '2018 Sales';
    dataSheet.cell('C18').formula = '=B14+C14';
    dataSheet.cell('B19').value = 'Gain %';
    dataSheet.cell('C19').formula = '=(C18-C17)/10000000';
    dataSheet.cell('C19').numberFormat = '0.00%';
    dataSheet.cell('C17').numberFormat = '_($ #,##0.00';
    dataSheet.cell('C18').numberFormat = '_($ #,##0.00';
    for (let row = 2; row <= 14; row++) {
        for (let column = 2; column <= 4; column++) {
            dataSheet.cell(row, column).numberFormat = '_($ #,##0.00';
        }
    }

    const greenHeader: CellStyle = { font: { bold: true }, fill: solidFill('C6E0B4') };
    applyStyle(dataSheet, ['A1', 'B1', 'C1', 'D1', 'E1'], greenHeader);
    applyStyle(dataSheet, ['A14', 'B14', 'C14', 'D14', 'E14'], greenHeader);
}

function addDashboardCards(sheet: Worksheet): void {
    ['B14:C14', 'B15:C15', 'B17:C17', 'B18:C18', 'E14:F14', 'E15:F15', 'E17:F17', 'E18:F18'].forEach((range: string): void => {
        sheet.range(range).merge();
    });

    sheet.cell('B14').value = '$ 4.51 M';
    sheet.cell('E14').formula = '=Data!D14';
    sheet.cell('B17').formula = '=Data!C19';
    sheet.cell('E17').formula = '=Data!E14';
    sheet.cell('B15').value = 'Sales Amount';
    sheet.cell('E15').value = 'Average Unit Price';
    sheet.cell('B18').value = 'Gross Profit Margin';
    sheet.cell('E18').value = 'Customer Count';

    applyCardStyle(sheet, ['B14', 'C14'], KPI_COLORS[0], false, '$#,##0.00');
    applyCardStyle(sheet, ['E14', 'F14'], KPI_COLORS[1], false, '$#,##0.00');
    applyCardStyle(sheet, ['B17', 'C17'], KPI_COLORS[2], false, '0.00%');
    applyCardStyle(sheet, ['E17', 'F17'], KPI_COLORS[3], false, '#,###');
    applyCardStyle(sheet, ['B15', 'C15'], KPI_COLORS[0], true);
    applyCardStyle(sheet, ['E15', 'F15'], KPI_COLORS[1], true);
    applyCardStyle(sheet, ['B18', 'C18'], KPI_COLORS[2], true);
    applyCardStyle(sheet, ['E18', 'F18'], KPI_COLORS[3], true);
}

function createYearlySalesWorkbook(): Workbook {
    const workbook = Workbook.create();
    const sheet = workbook.activeSheet;
    sheet.name = 'Sales Report';
    sheet.isGridLinesVisible = false;
    const dataSheet = workbook.addSheet('Data');

    CHART_COLUMN_WIDTHS.forEach((width: number, index: number): void => {
        sheet.setColumnWidth(index + 1, width);
    });
    sheet.setRowHeight(1, 22.5);
    for (let row = 2; row <= 32; row++) {
        sheet.setRowHeight(row, 15);
    }
    [[13, 12], [14, 21], [15, 15], [16, 3], [17, 21], [18, 15], [19, 12]].forEach(([row, height]: number[]): void => {
        sheet.setRowHeight(row, height);
    });

    sheet.range('A1:G1').merge();
    sheet.cell('A1').value = 'Yearly Sales';
    sheet.cell('A1').style = {
        font: { size: 14, bold: true },
        fill: solidFill(KPI_COLORS[0]),
        alignment: { horizontal: 'center', vertical: 'center' }
    };

    populateSalesData(dataSheet);
    addDashboardCards(sheet);
    sheet.cell('G30').value = '.';

    // Stacked column chart of the internet sales.
    const stacked = addMonthlyChart(sheet, ChartType.ColumnStacked, 2, 13, 'Data!$A$1:$B$13');
    stacked.isSeriesInRows = false;
    stacked.chartTitle = 'Internet Sales Amount';
    stacked.hasTitle = true;
    stacked.chartTitleArea.bold = true;
    stacked.chartTitleArea.size = 16;
    stacked.hasLegend = true;
    stacked.legend.position = LegendPosition.Bottom;
    stacked.primaryValueAxis.numberFormat = '$#,###';
    stacked.primaryValueAxis.hasMajorGridLines = false;
    stacked.primaryCategoryAxis.hasMajorGridLines = false;
    stacked.primaryCategoryAxis.majorTickMark = TickMarkType.None;
    stacked.primaryCategoryAxis.minorTickMark = TickMarkType.None;
    stacked.chartArea.fill.type = ChartFillType.Solid;
    stacked.chartArea.fill.foreColor = 'FFFFFF';
    stacked.chartArea.line.color = 'FFFFFF';
    stacked.series[0].serieFormat.fill.type = ChartFillType.Solid;
    stacked.series[0].serieFormat.fill.foreColor = '4472C4';
    stacked.series[0].serieFormat.line.color = '4472C4';

    // Line chart comparing internet and reseller sales.
    const comparison = addMonthlyChart(sheet, ChartType.Line, 20, 32, 'Data!$A$1:$C$13');
    comparison.isSeriesInRows = false;
    comparison.chartTitle = 'Internet Sales vs Reseller Sales';
    comparison.hasTitle = true;
    comparison.chartTitleArea.bold = true;
    comparison.chartTitleArea.size = 11;
    comparison.chartTitleArea.color = '666666';
    comparison.hasLegend = true;
    comparison.legend.position = LegendPosition.Bottom;
    comparison.legend.textArea.size = 9;
    comparison.legend.textArea.color = '666666';
    comparison.primaryValueAxis.numberFormat = '$#,###';
    comparison.primaryValueAxis.hasMajorGridLines = false;
    comparison.primaryCategoryAxis.hasMajorGridLines = false;
    comparison.primaryCategoryAxis.majorTickMark = TickMarkType.None;
    comparison.primaryCategoryAxis.minorTickMark = TickMarkType.None;
    comparison.chartArea.fill.type = ChartFillType.Solid;
    comparison.chartArea.fill.foreColor = 'FFFFFF';
    comparison.chartArea.line.color = 'FFFFFF';
    const comparisonColors = ['4472C4', 'ED7D31'];
    comparison.series.forEach((series, index: number): void => {
        series.serieFormat.line.color = comparisonColors[index];
    });

    return workbook;
}

export async function generateYearlySales(): Promise<void> {
    const bytes = await createYearlySalesWorkbook().save();
    downloadBytes(bytes, 'YearlySales.xlsx');
}

interface YearlySalesState {
    error: string;
}

export class YearlySales extends SampleBase<{}, YearlySalesState> {
    state: YearlySalesState = { error: '' };

    private generate = (): void => {
        this.setState({ error: '' });
        generateYearlySales().catch((error: unknown): void => {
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
                                            <td>Generate a yearly sales dashboard with summary cards, monthly data, and stacked-column and line charts.</td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="yearlysalesbtn"
                                                    cssClass="e-btn"
                                                    content="Generate Excel"
                                                    style={{ width: '150px', textTransform: 'capitalize' }}
                                                    onClick={this.generate}
                                                />
                                                {this.state.error ? <span id="yearlysales-error" role="alert" style={{ color: '#a4262c', marginLeft: '12px' }}>{this.state.error}</span> : null}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
                <div id="action-description">
                    <p>This sample creates a yearly sales dashboard and monthly sales report workbook.</p>
                </div>
                <div id="description">
                    <p>The Sales Report sheet includes four KPI cards, a stacked-column chart, and an Internet versus Reseller sales line chart. The Data sheet contains monthly sales, unit prices, customer counts, totals, and growth calculations.</p>
                </div>
            </div>
        );
    }
}

export default YearlySales;
