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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.YearlySales = exports.generateYearlySales = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_xlsx_1 = require("@syncfusion/ej2-xlsx");
var XLSX_MIME = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
function solidFill(rgb) {
    return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };
}
function downloadBytes(bytes, fileName) {
    var blob = new Blob([bytes.slice().buffer], { type: XLSX_MIME });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
}
function applyStyle(sheet, addresses, style) {
    for (var _i = 0, addresses_1 = addresses; _i < addresses_1.length; _i++) {
        var address = addresses_1[_i];
        sheet.cell(address).style = style;
    }
}
/* ------------------------------ Yearly Sales ----------------------------- */
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
var INTERNET_SALES = [226170, 212259, 181079, 188809, 198195, 235524, 185786, 196745, 164897, 175673, 212896, 325634];
var RESELLER_SALES = [170234, 189456, 168795, 143567, 163567, 163546, 143787, 149898, 153784, 164289, 172453, 223430];
var UNIT_PRICES = [202, 204, 191, 223, 203, 185, 198, 196, 220, 218, 299, 185];
var CUSTOMERS = [1861, 1522, 1410, 1488, 1781, 2155, 1657, 1767, 1448, 1556, 1928, 2956];
var KPI_COLORS = ['9BC2E6', 'F4B084', 'FFD966', 'A9D08E'];
var SALES_GRID_COLOR = 'BFBFBF';
var SALES_GRAY_TEXT = '7F7F7F';
var CHART_COLUMN_WIDTHS = [3.44, 11, 11, 0.92, 11, 11, 3.44];
function salesEdge() {
    return { style: ej2_xlsx_1.BorderStyle.Thin, color: { rgb: SALES_GRID_COLOR } };
}
function applyCardStyle(sheet, addresses, color, label, numberFormat) {
    // Label cards have a bottom border, value cards have a top border.
    var border = label
        ? { left: salesEdge(), right: salesEdge(), bottom: salesEdge() }
        : { left: salesEdge(), right: salesEdge(), top: salesEdge() };
    applyStyle(sheet, addresses, {
        font: label ? { color: { rgb: SALES_GRAY_TEXT } } : { size: 18, bold: true },
        fill: solidFill(color),
        alignment: { horizontal: 'center', vertical: 'center' },
        border: border
    });
    if (numberFormat) {
        for (var _i = 0, addresses_2 = addresses; _i < addresses_2.length; _i++) {
            var address = addresses_2[_i];
            sheet.cell(address).numberFormat = numberFormat;
        }
    }
}
function columnWidthInPoints(widthChars) {
    var widthPixels = Math.floor(((256 * widthChars + Math.floor(128 / 7)) / 256) * 7);
    return widthPixels * 0.75;
}
function addMonthlyChart(sheet, type, startRow, endRow, dataRange) {
    var chartWidth = CHART_COLUMN_WIDTHS.reduce(function (width, columnWidth) { return width + columnWidthInPoints(columnWidth); }, 0);
    var chartHeight = (endRow - startRow - 2) * 15;
    return sheet.addChart(type, startRow, 1, chartWidth, chartHeight, dataRange);
}
function populateSalesData(dataSheet) {
    dataSheet.setColumnWidth(2, 23);
    dataSheet.setColumnWidth(3, 23);
    dataSheet.setColumnWidth(4, 10);
    dataSheet.setColumnWidth(5, 10);
    ['Months', 'Internet Sales Amount', 'Reseller Sales Amount', 'Unit Price', 'Customers'].forEach(function (header, index) {
        dataSheet.cell(1, index + 1).value = header;
    });
    MONTHS.forEach(function (month, index) {
        var row = index + 2;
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
    for (var row = 2; row <= 14; row++) {
        for (var column = 2; column <= 4; column++) {
            dataSheet.cell(row, column).numberFormat = '_($ #,##0.00';
        }
    }
    var greenHeader = { font: { bold: true }, fill: solidFill('C6E0B4') };
    applyStyle(dataSheet, ['A1', 'B1', 'C1', 'D1', 'E1'], greenHeader);
    applyStyle(dataSheet, ['A14', 'B14', 'C14', 'D14', 'E14'], greenHeader);
}
function addDashboardCards(sheet) {
    ['B14:C14', 'B15:C15', 'B17:C17', 'B18:C18', 'E14:F14', 'E15:F15', 'E17:F17', 'E18:F18'].forEach(function (range) {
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
function createYearlySalesWorkbook() {
    var workbook = ej2_xlsx_1.Workbook.create();
    var sheet = workbook.activeSheet;
    sheet.name = 'Sales Report';
    sheet.isGridLinesVisible = false;
    var dataSheet = workbook.addSheet('Data');
    CHART_COLUMN_WIDTHS.forEach(function (width, index) {
        sheet.setColumnWidth(index + 1, width);
    });
    sheet.setRowHeight(1, 22.5);
    for (var row = 2; row <= 32; row++) {
        sheet.setRowHeight(row, 15);
    }
    [[13, 12], [14, 21], [15, 15], [16, 3], [17, 21], [18, 15], [19, 12]].forEach(function (_a) {
        var row = _a[0], height = _a[1];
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
    var stacked = addMonthlyChart(sheet, ej2_xlsx_1.ChartType.ColumnStacked, 2, 13, 'Data!$A$1:$B$13');
    stacked.isSeriesInRows = false;
    stacked.chartTitle = 'Internet Sales Amount';
    stacked.hasTitle = true;
    stacked.chartTitleArea.bold = true;
    stacked.chartTitleArea.size = 16;
    stacked.hasLegend = true;
    stacked.legend.position = ej2_xlsx_1.LegendPosition.Bottom;
    stacked.primaryValueAxis.numberFormat = '$#,###';
    stacked.primaryValueAxis.hasMajorGridLines = false;
    stacked.primaryCategoryAxis.hasMajorGridLines = false;
    stacked.primaryCategoryAxis.majorTickMark = ej2_xlsx_1.TickMarkType.None;
    stacked.primaryCategoryAxis.minorTickMark = ej2_xlsx_1.TickMarkType.None;
    stacked.chartArea.fill.type = ej2_xlsx_1.ChartFillType.Solid;
    stacked.chartArea.fill.foreColor = 'FFFFFF';
    stacked.chartArea.line.color = 'FFFFFF';
    stacked.series[0].serieFormat.fill.type = ej2_xlsx_1.ChartFillType.Solid;
    stacked.series[0].serieFormat.fill.foreColor = '4472C4';
    stacked.series[0].serieFormat.line.color = '4472C4';
    // Line chart comparing internet and reseller sales.
    var comparison = addMonthlyChart(sheet, ej2_xlsx_1.ChartType.Line, 20, 32, 'Data!$A$1:$C$13');
    comparison.isSeriesInRows = false;
    comparison.chartTitle = 'Internet Sales vs Reseller Sales';
    comparison.hasTitle = true;
    comparison.chartTitleArea.bold = true;
    comparison.chartTitleArea.size = 11;
    comparison.chartTitleArea.color = '666666';
    comparison.hasLegend = true;
    comparison.legend.position = ej2_xlsx_1.LegendPosition.Bottom;
    comparison.legend.textArea.size = 9;
    comparison.legend.textArea.color = '666666';
    comparison.primaryValueAxis.numberFormat = '$#,###';
    comparison.primaryValueAxis.hasMajorGridLines = false;
    comparison.primaryCategoryAxis.hasMajorGridLines = false;
    comparison.primaryCategoryAxis.majorTickMark = ej2_xlsx_1.TickMarkType.None;
    comparison.primaryCategoryAxis.minorTickMark = ej2_xlsx_1.TickMarkType.None;
    comparison.chartArea.fill.type = ej2_xlsx_1.ChartFillType.Solid;
    comparison.chartArea.fill.foreColor = 'FFFFFF';
    comparison.chartArea.line.color = 'FFFFFF';
    var comparisonColors = ['4472C4', 'ED7D31'];
    comparison.series.forEach(function (series, index) {
        series.serieFormat.line.color = comparisonColors[index];
    });
    return workbook;
}
function generateYearlySales() {
    return __awaiter(this, void 0, void 0, function () {
        var bytes;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, createYearlySalesWorkbook().save()];
                case 1:
                    bytes = _a.sent();
                    downloadBytes(bytes, 'YearlySales.xlsx');
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateYearlySales = generateYearlySales;
var YearlySales = /** @class */ (function (_super) {
    __extends(YearlySales, _super);
    function YearlySales() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { error: '' };
        _this.generate = function () {
            _this.setState({ error: '' });
            generateYearlySales().catch(function (error) {
                _this.setState({ error: error instanceof Error ? error.message : 'Unable to generate the Excel workbook.' });
            });
        };
        return _this;
    }
    YearlySales.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Generate a yearly sales dashboard with summary cards, monthly data, and stacked-column and line charts.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "yearlysalesbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }),
                                            this.state.error ? React.createElement("span", { id: "yearlysales-error", role: "alert", style: { color: '#a4262c', marginLeft: '12px' } }, this.state.error) : null)))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample creates a yearly sales dashboard and monthly sales report workbook.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Sales Report sheet includes four KPI cards, a stacked-column chart, and an Internet versus Reseller sales line chart. The Data sheet contains monthly sales, unit prices, customer counts, totals, and growth calculations."))));
    };
    return YearlySales;
}(sample_base_1.SampleBase));
exports.YearlySales = YearlySales;
exports.default = YearlySales;
