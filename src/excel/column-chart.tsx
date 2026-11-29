import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { Workbook, ChartFillType, ChartType, DataLabelPosition, LegendPosition, TickMarkType } from '@syncfusion/ej2-xlsx';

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

export function generateColumnChart(): void {
    // Create a new workbook and write the sales report data
    const workbook = Workbook.create();
    const sheet = workbook.activeSheet;
    sheet.range('A1:C1').merge();
    sheet.cell('A1').value = 'Sales Report';
    sheet.cell('A2').value = 'Items';
    sheet.cell('B2').value = 'Amount (in $)';
    sheet.cell('C2').value = 'Count';

    const items: string[] = ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'];
    const amounts: number[] = [2776, 1077, 2287, 1368, 3325];
    const counts: number[] = [925, 378, 880, 581, 189];
    for (let i = 0; i < items.length; i++) {
        sheet.cell(3 + i, 1).value = items[i];
        sheet.cell(3 + i, 2).number = amounts[i];
        sheet.cell(3 + i, 3).number = counts[i];
        sheet.cell(3 + i, 2).numberFormat = '$#,##0';
        sheet.cell(3 + i, 3).numberFormat = '#,##0';
    }

    // Content-sized widths for A:C (the XLSX API has no auto-fit operation).
    sheet.setColumnWidth(1, 24);
    sheet.setColumnWidth(2, 18);
    sheet.setColumnWidth(3, 14);
    sheet.setRowHeight(1, 32);
    sheet.setRowHeight(2, 24);

    const cellBorder = {
        left: { style: 'thin' as const, color: { rgb: 'E6E6E6' } },
        right: { style: 'thin' as const, color: { rgb: 'E6E6E6' } },
        top: { style: 'thin' as const, color: { rgb: 'E6E6E6' } },
        bottom: { style: 'thin' as const, color: { rgb: 'E6E6E6' } }
    };

    sheet.cell('A1').style = {
        font: { name: 'Verdana', bold: true, size: 24, color: { rgb: 'FFFFFF' } },
        fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: '1F4E78' } },
        alignment: { horizontal: 'center', vertical: 'center' },
        border: cellBorder
    };

    for (let col = 1; col <= 3; col++) {
        sheet.cell(2, col).style = {
            font: { name: 'Verdana', bold: true, size: 12, color: { rgb: '000000' } },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: 'F5F5F5' } },
            alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },
            border: cellBorder
        };
        for (let row = 3; row <= 7; row++) {
            sheet.cell(row, col).style = {
                font: { name: 'Verdana', size: 11, color: { rgb: '000000' } },
                fill: {
                    type: 'pattern',
                    patternType: 'solid',
                    fgColor: { rgb: '9BC2E6' }
                },
                alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },
                border: cellBorder
            };
        }
    }

    // Re-apply number formats after style (style assignment can drop them)
    for (let row = 3; row <= 7; row++) {
        sheet.cell(row, 2).numberFormat = '$#,##0';
        sheet.cell(row, 3).numberFormat = '#,##0';
    }

    // Add a clustered column chart below the data using both numeric columns
    const chart = sheet.addChart(
        ChartType.ColumnClustered,
        10, 1, 560, 340,
        'Sheet1!$A$2:$C$7'
    );
    chart.chartTitle = 'Sales Report';
    chart.hasTitle = true;
    chart.hasLegend = true;
    chart.legend.position = LegendPosition.Bottom;
    chart.chartTitleArea.size = 16;
    chart.chartTitleArea.bold = true;
    chart.chartArea.fill.type = ChartFillType.Solid;
    chart.chartArea.fill.foreColor = 'FFFFFF';
    chart.plotArea.fill.type = ChartFillType.Solid;
    chart.plotArea.fill.foreColor = 'F7FBFF';
    chart.plotArea.line.color = 'B4C7E7';
    chart.plotArea.line.weightPt = 1;

    // Category (X) axis: draw it and title it 'Items'
    const categoryAxis = chart.primaryCategoryAxis;
    categoryAxis.visible = true;
    categoryAxis.title = 'Items';
    categoryAxis.titleArea.bold = true;
    categoryAxis.titleArea.size = 12;
    categoryAxis.hasMajorGridLines = false;
    categoryAxis.majorTickMark = TickMarkType.Outside;
    categoryAxis.minorTickMark = TickMarkType.None;

    // Value (Y) axis: draw it, title it 'Amount / Count', and grid the plot against it
    const valueAxis = chart.primaryValueAxis;
    valueAxis.visible = true;
    valueAxis.title = 'Amount / Count';
    valueAxis.titleArea.bold = true;
    valueAxis.titleArea.size = 12;
    valueAxis.hasMajorGridLines = true;
    valueAxis.majorTickMark = TickMarkType.Outside;
    valueAxis.minorTickMark = TickMarkType.None;
    valueAxis.numberFormat = '#,##0';

    // Data labels and distinct colors for both numeric series
    const seriesColors: string[] = ['4472C4', 'ED7D31'];
    for (let i = 0; i < chart.series.length; i++) {
        const series = chart.series[i];
        series.dataLabels.isValue = true;
        series.dataLabels.position = DataLabelPosition.OutsideEnd;
        series.dataLabels.textArea.size = 8;
        series.dataLabels.textArea.bold = false;
        series.serieFormat.fill.type = ChartFillType.Solid;
        series.serieFormat.fill.foreColor = seriesColors[i] || '4472C4';
        series.serieFormat.line.color = seriesColors[i] || '4472C4';
    }

    downloadWorkbook(workbook, 'ColumnChart.xlsx');
}

export default class ColumnChart extends SampleBase<{}, {}> {
    private generate = (): void => {
        void generateColumnChart();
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
                                            <td>Click the button to view an Excel workbook containing a column chart generated by React XLSX Library. Please note that Microsoft Excel or its equivalent is required to view the resultant workbook.</td>
                                        </tr>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    id="columnchartbtn"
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
                    <p>This sample demonstrates how to create a clustered column chart in an Excel worksheet.</p>
                </div>
                <div id="description">
                    <p>This sample shows how to create Excel charts using data from a worksheet. It also covers chart types, titles, legends, axes, data labels, and other chart elements.</p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li>Create charts from worksheet data.</li>
                        <li>Choose from different chart types.</li>
                        <li>Set chart titles and legends.</li>
                        <li>Customize chart axes and layout.</li>
                        <li>Add labels to data points.</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/charts">Charts</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/excel/excel-library/javascript/images">Images</a></li>
                    </ul>
                </div>
            </div>
        );
    }
}
