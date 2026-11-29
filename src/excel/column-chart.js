"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateColumnChart = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_xlsx_1 = require("@syncfusion/ej2-xlsx");
var XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function downloadWorkbook(workbook, fileName) {
    workbook.save().then(function (bytes) {
        var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    });
}
function generateColumnChart() {
    // Create a new workbook and write the sales report data
    var workbook = ej2_xlsx_1.Workbook.create();
    var sheet = workbook.activeSheet;
    sheet.range('A1:C1').merge();
    sheet.cell('A1').value = 'Sales Report';
    sheet.cell('A2').value = 'Items';
    sheet.cell('B2').value = 'Amount (in $)';
    sheet.cell('C2').value = 'Count';
    var items = ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'];
    var amounts = [2776, 1077, 2287, 1368, 3325];
    var counts = [925, 378, 880, 581, 189];
    for (var i = 0; i < items.length; i++) {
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
    var cellBorder = {
        left: { style: 'thin', color: { rgb: 'E6E6E6' } },
        right: { style: 'thin', color: { rgb: 'E6E6E6' } },
        top: { style: 'thin', color: { rgb: 'E6E6E6' } },
        bottom: { style: 'thin', color: { rgb: 'E6E6E6' } }
    };
    sheet.cell('A1').style = {
        font: { name: 'Verdana', bold: true, size: 24, color: { rgb: 'FFFFFF' } },
        fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: '1F4E78' } },
        alignment: { horizontal: 'center', vertical: 'center' },
        border: cellBorder
    };
    for (var col = 1; col <= 3; col++) {
        sheet.cell(2, col).style = {
            font: { name: 'Verdana', bold: true, size: 12, color: { rgb: '000000' } },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: 'F5F5F5' } },
            alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },
            border: cellBorder
        };
        for (var row = 3; row <= 7; row++) {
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
    for (var row = 3; row <= 7; row++) {
        sheet.cell(row, 2).numberFormat = '$#,##0';
        sheet.cell(row, 3).numberFormat = '#,##0';
    }
    // Add a clustered column chart below the data using both numeric columns
    var chart = sheet.addChart(ej2_xlsx_1.ChartType.ColumnClustered, 10, 1, 560, 340, 'Sheet1!$A$2:$C$7');
    chart.chartTitle = 'Sales Report';
    chart.hasTitle = true;
    chart.hasLegend = true;
    chart.legend.position = ej2_xlsx_1.LegendPosition.Bottom;
    chart.chartTitleArea.size = 16;
    chart.chartTitleArea.bold = true;
    chart.chartArea.fill.type = ej2_xlsx_1.ChartFillType.Solid;
    chart.chartArea.fill.foreColor = 'FFFFFF';
    chart.plotArea.fill.type = ej2_xlsx_1.ChartFillType.Solid;
    chart.plotArea.fill.foreColor = 'F7FBFF';
    chart.plotArea.line.color = 'B4C7E7';
    chart.plotArea.line.weightPt = 1;
    // Category (X) axis: draw it and title it 'Items'
    var categoryAxis = chart.primaryCategoryAxis;
    categoryAxis.visible = true;
    categoryAxis.title = 'Items';
    categoryAxis.titleArea.bold = true;
    categoryAxis.titleArea.size = 12;
    categoryAxis.hasMajorGridLines = false;
    categoryAxis.majorTickMark = ej2_xlsx_1.TickMarkType.Outside;
    categoryAxis.minorTickMark = ej2_xlsx_1.TickMarkType.None;
    // Value (Y) axis: draw it, title it 'Amount / Count', and grid the plot against it
    var valueAxis = chart.primaryValueAxis;
    valueAxis.visible = true;
    valueAxis.title = 'Amount / Count';
    valueAxis.titleArea.bold = true;
    valueAxis.titleArea.size = 12;
    valueAxis.hasMajorGridLines = true;
    valueAxis.majorTickMark = ej2_xlsx_1.TickMarkType.Outside;
    valueAxis.minorTickMark = ej2_xlsx_1.TickMarkType.None;
    valueAxis.numberFormat = '#,##0';
    // Data labels and distinct colors for both numeric series
    var seriesColors = ['4472C4', 'ED7D31'];
    for (var i = 0; i < chart.series.length; i++) {
        var series = chart.series[i];
        series.dataLabels.isValue = true;
        series.dataLabels.position = ej2_xlsx_1.DataLabelPosition.OutsideEnd;
        series.dataLabels.textArea.size = 8;
        series.dataLabels.textArea.bold = false;
        series.serieFormat.fill.type = ej2_xlsx_1.ChartFillType.Solid;
        series.serieFormat.fill.foreColor = seriesColors[i] || '4472C4';
        series.serieFormat.line.color = seriesColors[i] || '4472C4';
    }
    downloadWorkbook(workbook, 'ColumnChart.xlsx');
}
exports.generateColumnChart = generateColumnChart;
var ColumnChart = /** @class */ (function (_super) {
    __extends(ColumnChart, _super);
    function ColumnChart() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void generateColumnChart();
        };
        return _this;
    }
    ColumnChart.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view an Excel workbook containing a column chart generated by React XLSX Library. Please note that Microsoft Excel or its equivalent is required to view the resultant workbook.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "columnchartbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create a clustered column chart in an Excel worksheet.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample shows how to create Excel charts using data from a worksheet. It also covers chart types, titles, legends, axes, data labels, and other chart elements."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Create charts from worksheet data."),
                    React.createElement("li", null, "Choose from different chart types."),
                    React.createElement("li", null, "Set chart titles and legends."),
                    React.createElement("li", null, "Customize chart axes and layout."),
                    React.createElement("li", null, "Add labels to data points.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/charts" }, "Charts")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/images" }, "Images"))))));
    };
    return ColumnChart;
}(sample_base_1.SampleBase));
exports.default = ColumnChart;
