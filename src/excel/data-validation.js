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
exports.generateDataValidation = void 0;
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
function generateDataValidation() {
    var workbook = ej2_xlsx_1.Workbook.create();
    var sheet = workbook.activeSheet;
    sheet.range('B2:C2').merge();
    sheet.cell('B2').value = 'Simple Data validation';
    sheet.cell('B5').value = 'Validation criteria';
    sheet.cell('C5').value = 'Validation';
    sheet.cell('B2').style = { font: { bold: true, size: 16 }, alignment: { horizontal: 'center' } };
    sheet.cell('B5').style = { font: { bold: true } };
    sheet.cell('C5').style = { font: { bold: true } };
    ['C7', 'C9', 'C11', 'C13', 'C15'].forEach(function (address) { return sheet.cell(address).style = { border: { left: { style: ej2_xlsx_1.BorderStyle.Medium }, right: { style: ej2_xlsx_1.BorderStyle.Medium }, top: { style: ej2_xlsx_1.BorderStyle.Medium }, bottom: { style: ej2_xlsx_1.BorderStyle.Medium } } }; });
    var validations = [{ cell: 'C7', label: 'Select an item from the validation list', type: 'list', first: '"PDF,XlsIO,DocIO"', error: 'Select PDF, XlsIO, or DocIO from the dropdown list.', prompt: 'Select an item from the validation list.' }, { cell: 'C9', label: 'Enter a Number to validate', type: 'whole', first: '0', second: '10', error: 'Enter Value between 0 to 10', prompt: 'Data Validation using Condition for Numbers' }, { cell: 'C11', label: 'Enter the Date to validate', type: 'date', first: '37751', second: '38117', error: 'Enter Value between 5/10/2003 to 5/10/2004', prompt: 'Data Validation using Condition for Date' }, { cell: 'C13', label: 'Enter the Text to validate', type: 'textLength', first: '1', second: '6', error: 'Retype text length to 6 character', prompt: 'Data Validation using Condition for TextLength' }, { cell: 'C15', label: 'Enter the Time to validate', type: 'time', first: '0.4166666667', second: '0.5', error: 'Enter the Correct time between 10 to 12', prompt: 'Data Validation using Condition for Time' }];
    validations.forEach(function (item) { var validation = sheet.dataValidations.add(item.cell); sheet.cell(item.cell.replace('C', 'B')).value = item.label; validation.type = item.type; if (item.type !== 'list')
        validation.operator = 'between'; validation.firstFormula = item.first; validation.secondFormula = item.second; validation.showErrorMessage = true; validation.errorTitle = 'ERROR'; validation.error = item.error; validation.prompt = item.prompt; validation.showInputMessage = true; if (item.type === 'list') {
        validation.showListDropdown = true;
        validation.allowBlank = false;
    } });
    sheet.setColumnWidth(2, 44);
    sheet.setColumnWidth(3, 20);
    for (var row = 2; row <= 15; row++)
        sheet.setRowHeight(row, 22);
    sheet.setRowHeight(2, 30);
    downloadWorkbook(workbook, 'DataValidation.xlsx');
}
exports.generateDataValidation = generateDataValidation;
var DataValidation = /** @class */ (function (_super) {
    __extends(DataValidation, _super);
    function DataValidation() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            void generateDataValidation();
        };
        return _this;
    }
    DataValidation.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Click the button to view an Excel workbook with data validation rules generated by the React XLSX Library. Please note that Microsoft Excel or an equivalent application is required to view the generated workbook.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "datavalidationbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: this.generate }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to apply data validation rules in a worksheet using the React Excel Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample shows how to validate the data entered in Excel cells. It covers dropdown lists, value restrictions, input messages, and error alerts to help prevent invalid entries."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Apply validation to cell ranges."),
                    React.createElement("li", null, "Create dropdown lists for cells."),
                    React.createElement("li", null, "Restrict numbers and date values."),
                    React.createElement("li", null, "Show messages for data entry."),
                    React.createElement("li", null, "Display alerts for invalid values.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/data-validation" }, "Data Validation")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/formulas" }, "Formula"))))));
    };
    return DataValidation;
}(sample_base_1.SampleBase));
exports.default = DataValidation;
