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
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_docx_1 = require("@syncfusion/ej2-docx");
function generate() {
    return __awaiter(this, void 0, void 0, function () {
        var doc, section, paragraph, chart, data, purchaseSeries, expenseSeries;
        return __generator(this, function (_a) {
            doc = ej2_docx_1.WordDocument.create();
            section = doc.lastSection;
            section.pageSetup.margins.all = 70;
            paragraph = section.body.paragraphs[0];
            paragraph.applyStyle(ej2_docx_1.BuiltInStyle.Heading1);
            paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
            paragraph.appendText('Northwind Management Report').characterFormat.textColor = ej2_docx_1.Color.SteelBlue;
            paragraph = section.body.appendParagraph();
            paragraph.paragraphFormat.beforeSpacing = 20;
            chart = paragraph.appendChart(ej2_docx_1.ChartType.BarClustered, 490, 300);
            chart.chartTitle = 'Purchase Details';
            chart.chartTitleArea.fontName = 'Calibri';
            chart.chartTitleArea.size = 14;
            data = [
                ['Gravad lax', 286, 1300], ['Louisiana Hot spiced Okara', 680, 700],
                ['Mascarpone Fabioli', 288, 1280], ['Wimmers gute SemmelKnodel', 200, 1200],
                ['Maxilaku', 731, 2660]
            ];
            chart.chartData.setValue(1, 1, '');
            chart.chartData.setValue(1, 2, 'Sum of Purchases');
            chart.chartData.setValue(1, 3, 'Sum of Future Expenses');
            data.forEach(function (row, i) {
                chart.chartData.setValue(i + 2, 1, row[0]);
                chart.chartData.setValue(i + 2, 2, row[1]);
                chart.chartData.setValue(i + 2, 3, row[2]);
            });
            purchaseSeries = chart.addSeries('Sum of Purchases');
            purchaseSeries.categoryLabels = chart.chartData.getRange(2, 1, 6, 1);
            purchaseSeries.values = chart.chartData.getRange(2, 2, 6, 2);
            expenseSeries = chart.addSeries('Sum of Future Expenses');
            expenseSeries.categoryLabels = chart.chartData.getRange(2, 1, 6, 1);
            expenseSeries.values = chart.chartData.getRange(2, 3, 6, 3);
            chart.hasDataTable = true;
            chart.hasLegend = false;
            chart.chartArea.fill.foreColor = '#D0CECE';
            chart.plotArea.fill.foreColor = '#D0CECE';
            doc.save('BarChart.docx');
            return [2 /*return*/];
        });
    });
}
var BarChart = /** @class */ (function (_super) {
    __extends(BarChart, _super);
    function BarChart() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            generate();
        };
        return _this;
    }
    BarChart.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordBarChartBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () { generate().catch(function (err) { console.error('Generate DOCX failed:', err); }); } }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to insert a bar chart into the Word document using Syncfusion JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample inserts a clustered bar chart with two series into a Word document using the Syncfusion JavaScript Word Library. It adds a heading, shows a data table, hides the legend and styles the chart background, then downloads the generated DOCX document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Bar chart"),
                        " \u2014 insert a clustered bar chart with multiple series."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Data table"),
                        " \u2014 display the chart data table with ",
                        React.createElement("code", null, "hasDataTable"),
                        "."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Legend"),
                        " \u2014 toggle the legend with ",
                        React.createElement("code", null, "hasLegend"),
                        "."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Formatting"),
                        " \u2014 heading style, alignment and chart area fill.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-charts" }, "Working with Charts"))))));
    };
    return BarChart;
}(sample_base_1.SampleBase));
exports.default = BarChart;
