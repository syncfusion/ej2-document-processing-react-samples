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
exports.createPresentationWithTable = void 0;
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pptx_1 = require("@syncfusion/ej2-pptx");
function createPresentationWithTable() {
    var _a, _b;
    return __awaiter(this, void 0, void 0, function () {
        var presentation, slide, titleTextBox, titleTextBody, titleParagraph, titleTextPart, table, headerValues, columnIndex, headerCell, headerTextBody, headerParagraph, headerTextPart, salesData, rowIndex, columnIndex, dataCell, cellTextBody, cellParagraph, cellTextPart;
        return __generator(this, function (_c) {
            switch (_c.label) {
                case 0:
                    presentation = ej2_pptx_1.Presentation.create();
                    slide = presentation.slides.add({ layout: ej2_pptx_1.SlideLayoutType.Blank });
                    titleTextBox = slide.shapes.addTextBox({
                        bounds: {
                            x: 1.17 * 72,
                            y: 0,
                            width: 11 * 72,
                            height: 1.76 * 72,
                        },
                        name: 'Title',
                    });
                    titleTextBody = titleTextBox.textBody;
                    titleParagraph = titleTextBody === null || titleTextBody === void 0 ? void 0 : titleTextBody.addParagraph();
                    if (titleParagraph) {
                        titleParagraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                        titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');
                        titleTextPart.font.fontName = 'Arial';
                        titleTextPart.font.fontSize = 28;
                        titleTextPart.font.bold = true;
                    }
                    table = slide.shapes.addTable({
                        rows: 10,
                        columns: 9,
                        title: 'PerformanceTable',
                        bounds: {
                            x: 0.86 * 72,
                            y: 1.33 * 72,
                            width: 11.9 * 72,
                            height: 5.26 * 72,
                        },
                    });
                    headerValues = [
                        'Month',
                        'Product A',
                        'Product B',
                        'Product C',
                        'Product D',
                        'Product E',
                        'Product F',
                        'Average',
                        'Target',
                    ];
                    for (columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
                        headerCell = table.getCell(0, columnIndex);
                        headerCell.setDirectCellProperties({
                            anchor: 'ctr',
                        });
                        headerTextBody = headerCell.textBody;
                        if (!headerTextBody) {
                            continue;
                        }
                        headerParagraph = (_a = headerTextBody.paragraphs[0]) !== null && _a !== void 0 ? _a : headerTextBody.addParagraph();
                        headerParagraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Center;
                        headerTextPart = headerParagraph.addTextPart(headerValues[columnIndex]);
                        headerTextPart.font.fontName = 'Arial';
                        headerTextPart.font.fontSize = 14;
                        headerTextPart.font.bold = true;
                    }
                    salesData = [
                        ['Jan', '20000', '4200', '8000', '12000', '4700', '15000', '9000', '10000'],
                        ['Feb', '30000', '12000', '4200', '14000', '12000', '16000', '12000', '15000'],
                        ['Mar', '43000', '30000', '15000', '20000', '15000', '11000', '22000', '20000'],
                        ['Apr', '35000', '27000', '21000', '25000', '21000', '14000', '23800', '25000'],
                        ['May', '40000', '33000', '26000', '30000', '25000', '17000', '28500', '30000'],
                        ['Jun', '50000', '41000', '33000', '36000', '33000', '20000', '35500', '35000'],
                        ['Jul', '55000', '45000', '39000', '40000', '37000', '22000', '39700', '40000'],
                        ['Aug', '60000', '48000', '42000', '45000', '40000', '25000', '43300', '45000'],
                        ['Sep', '63000', '52000', '48000', '48000', '44000', '27000', '46700', '50000'],
                    ];
                    for (rowIndex = 0; rowIndex < salesData.length; rowIndex++) {
                        for (columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
                            dataCell = table.getCell(rowIndex + 1, columnIndex);
                            cellTextBody = dataCell.textBody;
                            if (!cellTextBody) {
                                continue;
                            }
                            cellParagraph = (_b = cellTextBody.paragraphs[0]) !== null && _b !== void 0 ? _b : cellTextBody.addParagraph();
                            cellParagraph.horizontalAlignment = ej2_pptx_1.HorizontalAlignmentType.Left;
                            cellTextPart = cellParagraph.addTextPart(salesData[rowIndex][columnIndex]);
                            cellTextPart.font.fontName = 'Arial';
                            cellTextPart.font.fontSize = 14;
                        }
                    }
                    return [4 /*yield*/, presentation.save('TablePresentation.pptx')];
                case 1:
                    _c.sent();
                    return [2 /*return*/];
            }
        });
    });
}
exports.createPresentationWithTable = createPresentationWithTable;
var Table = /** @class */ (function (_super) {
    __extends(Table, _super);
    function Table() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void createPresentationWithTable();
        };
        return _this;
    }
    Table.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { style: { width: '100%' } },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view a PowerPoint presentation generated using JavaScript PowerPoint library. Please note that Microsoft PowerPoint viewer or its equivalent is required to view the resultant document.")))),
                            React.createElement("div", { style: { paddingTop: '22px' } },
                                React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "tableBtn", cssClass: "e-btn", content: "Create Presentation", onClick: this.generate })))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create and customize a table in a PowerPoint presentation using the JavaScript PowerPoint Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the table creation and formatting features of the JavaScript PowerPoint Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Table creation"),
                        " Creates structured tables in PowerPoint presentations."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Table formatting"),
                        " - Applies formatting such as cell background colors, font styles, and text alignment."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Header styling"),
                        " - Formats the header row with bold text, white font color, and blue background."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Alternating row colors"),
                        " - Applies alternating background colors to data rows for better readability.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/powerpoint/powerpoint-library/javascript/working-with-tables" }, "Working with Tables"))))));
    };
    return Table;
}(sample_base_1.SampleBase));
exports.default = Table;
