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
exports.AttendanceTracker = exports.generateAttendanceTracker = void 0;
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
function columnName(column) {
    var name = '';
    while (column > 0) {
        var remainder = (column - 1) % 26;
        name = String.fromCharCode(65 + remainder) + name;
        column = Math.floor((column - 1) / 26);
    }
    return name;
}
/* --------------------------- Attendance Tracker -------------------------- */
var ATTENDANCE_EMPLOYEES = [
    'Maria Anders', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund',
    'Hanna Moos', 'Frederique Citeaux', 'Martin Sommer', 'Laurence Lebihan', 'Elizabeth Lincoln',
    'Victoria Ashworth', 'Patricio Simpson', 'Francisco Chang', 'Yang Wang', 'Pedro Afonso',
    'Elizabeth Brown', 'Steve Rogers', 'Ann Devon', 'Philip Cramer', 'Daniel Tonini',
    'Annette Roulet', 'John Smith', 'Maria Larsson', 'Howard Stark', 'Peter Franken',
    'Aria Cruz', 'Philip Gary', 'Fran Willamson', 'Howard Snyde', 'Mario Pontes'
];
var ATTENDANCE_SUPERVISORS = ['Mary Saveley', 'Liz Nixon', 'Liu Wong', 'Michael Holz'];
var WEEKDAY_STATUSES = ['P', 'L', 'P', 'A', 'P'];
var STATUS_FORMATS = [
    { status: 'L', color: 'FDA75C' },
    { status: 'A', color: 'FF697C' },
    { status: 'P', color: '43E979' },
    { status: 'WE', color: 'F0F0F0' }
];
function attendanceBorder(color) {
    var edge = { style: ej2_xlsx_1.BorderStyle.Thin, color: { rgb: color } };
    return { left: edge, right: edge, top: edge, bottom: edge };
}
function generateAttendanceTracker() {
    return __awaiter(this, void 0, void 0, function () {
        var today, year, month, daysInMonth, firstDayColumn, lastColumn, lastDayColumnName, lastEmployeeRow, randomItem, workbook, sheet, headers, day, attendanceRange, validation, _i, STATUS_FORMATS_1, statusFormat, rule, dataBarColors, column, rule, column, row, _loop_1, row, column, _a;
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    today = new Date();
                    year = today.getFullYear();
                    month = today.getMonth();
                    daysInMonth = new Date(year, month + 1, 0).getDate();
                    firstDayColumn = 8;
                    lastColumn = 7 + daysInMonth;
                    lastDayColumnName = columnName(lastColumn);
                    lastEmployeeRow = ATTENDANCE_EMPLOYEES.length + 1;
                    randomItem = function (items) { return items[Math.floor(Math.random() * items.length)]; };
                    workbook = ej2_xlsx_1.Workbook.create();
                    sheet = workbook.activeSheet;
                    sheet.isGridLinesVisible = false;
                    sheet.name = "".concat(today.toLocaleString('en-US', { month: 'short' }), "-").concat(year);
                    headers = ['Employee Name', 'Supervisor', 'Present Count', 'Leave Count', 'Absent Count', 'Unplanned %', 'Planned %'];
                    headers.forEach(function (header, index) {
                        sheet.cell(1, index + 1).value = header;
                    });
                    for (day = 1; day <= daysInMonth; day++) {
                        sheet.cell(1, firstDayColumn + day - 1).value = day;
                    }
                    ATTENDANCE_EMPLOYEES.forEach(function (employee, index) {
                        var row = index + 2;
                        sheet.cell(row, 1).value = employee;
                        sheet.cell(row, 2).value = randomItem(ATTENDANCE_SUPERVISORS);
                        for (var day = 1; day <= daysInMonth; day++) {
                            var weekday = new Date(year, month, day).getDay();
                            sheet.cell(row, firstDayColumn + day - 1).value = weekday === 0 || weekday === 6 ? 'WE' : randomItem(WEEKDAY_STATUSES);
                        }
                        var dayRange = "H".concat(row, ":").concat(lastDayColumnName).concat(row);
                        sheet.cell(row, 3).formula = "=COUNTIF(".concat(dayRange, ",\"P\")");
                        sheet.cell(row, 4).formula = "=COUNTIF(".concat(dayRange, ",\"L\")");
                        sheet.cell(row, 5).formula = "=COUNTIF(".concat(dayRange, ",\"A\")");
                        sheet.cell(row, 6).formula = "=IFERROR(E".concat(row, "/(C").concat(row, "+D").concat(row, "+E").concat(row, "),0)");
                        sheet.cell(row, 7).formula = "=IFERROR(D".concat(row, "/(C").concat(row, "+D").concat(row, "+E").concat(row, "),0)");
                    });
                    attendanceRange = "H2:".concat(lastDayColumnName).concat(lastEmployeeRow);
                    validation = sheet.dataValidations.add(attendanceRange);
                    validation.type = 'list';
                    validation.firstFormula = '"P,A,L,WE"';
                    validation.showListDropdown = true;
                    for (_i = 0, STATUS_FORMATS_1 = STATUS_FORMATS; _i < STATUS_FORMATS_1.length; _i++) {
                        statusFormat = STATUS_FORMATS_1[_i];
                        rule = sheet.conditionalFormats.add(attendanceRange);
                        rule.type = 'cellIs';
                        rule.operator = 'equal';
                        rule.firstFormula = "\"".concat(statusFormat.status, "\"");
                        rule.format = { fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: statusFormat.color } } };
                    }
                    dataBarColors = ['3DF28E', 'F24717', 'FF0A45', '8E8E8E', '3888FE'];
                    for (column = 3; column <= 7; column++) {
                        rule = sheet.conditionalFormats.add("".concat(columnName(column), "2:").concat(columnName(column)).concat(lastEmployeeRow));
                        rule.type = 'dataBar';
                        if (rule.dataBar) {
                            rule.dataBar.barColor = { rgb: dataBarColors[column - 3] };
                        }
                    }
                    for (column = 1; column <= lastColumn; column++) {
                        sheet.setColumnWidth(column, column <= 2 ? 20 : column <= 7 ? 16 : 4);
                    }
                    sheet.setRowHeight(1, 24);
                    for (row = 2; row <= lastEmployeeRow; row++) {
                        sheet.setRowHeight(row, 20);
                    }
                    _loop_1 = function (row) {
                        var _loop_2 = function (column) {
                            var statusFormat = column >= firstDayColumn
                                ? STATUS_FORMATS.find(function (item) { return item.status === sheet.cell(row, column).value; })
                                : undefined;
                            sheet.cell(row, column).style = {
                                font: { bold: true, color: { rgb: '404040' }, size: 12 },
                                fill: solidFill(statusFormat ? statusFormat.color : 'FFFFFF'),
                                border: column <= 7 ? attendanceBorder('BFBFBF') : attendanceBorder('FFFFFF'),
                                alignment: { horizontal: column <= 2 ? 'left' : 'center', vertical: 'center', indent: column <= 2 ? 1 : 0 }
                            };
                        };
                        for (var column = 1; column <= lastColumn; column++) {
                            _loop_2(column);
                        }
                        sheet.cell(row, 6).numberFormat = '0.00 %';
                        sheet.cell(row, 7).numberFormat = '0.00 %';
                    };
                    // Styles are applied last so they sit on top of the values and formulas.
                    for (row = 2; row <= lastEmployeeRow; row++) {
                        _loop_1(row);
                    }
                    for (column = 1; column <= lastColumn; column++) {
                        sheet.cell(1, column).style = {
                            font: { bold: true, color: { rgb: 'FFFFFF' }, size: 12 },
                            fill: solidFill('3A3838'),
                            border: attendanceBorder('BFBFBF'),
                            alignment: { horizontal: column <= 7 ? 'left' : 'center', vertical: 'center', indent: column <= 7 ? 1 : 0 }
                        };
                    }
                    _a = downloadBytes;
                    return [4 /*yield*/, workbook.save()];
                case 1:
                    _a.apply(void 0, [_b.sent(), 'AttendanceTracker.xlsx']);
                    return [2 /*return*/];
            }
        });
    });
}
exports.generateAttendanceTracker = generateAttendanceTracker;
var AttendanceTracker = /** @class */ (function (_super) {
    __extends(AttendanceTracker, _super);
    function AttendanceTracker() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { error: '' };
        _this.generate = function () {
            _this.setState({ error: '' });
            generateAttendanceTracker().catch(function (error) {
                _this.setState({ error: error instanceof Error ? error.message : 'Unable to generate the Excel workbook.' });
            });
        };
        return _this;
    }
    AttendanceTracker.prototype.render = function () {
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("table", { width: "100%" },
                                React.createElement("tbody", null,
                                    React.createElement("tr", null,
                                        React.createElement("td", null, "Generate a monthly attendance tracker with employee summaries, daily attendance statuses, data validation, and conditional formatting. Microsoft Excel or an equivalent application is required to view the generated workbook.")),
                                    React.createElement("tr", null,
                                        React.createElement("td", { align: "left" },
                                            React.createElement("br", null),
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "attendancetrackerbtn", cssClass: "e-btn", content: "Create Document", style: { width: '160px', textTransform: 'capitalize' }, onClick: this.generate }),
                                            this.state.error ? React.createElement("span", { id: "attendancetracker-error", role: "alert", style: { color: '#a4262c', marginLeft: '12px' } }, this.state.error) : null)))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample creates an attendance tracker for the current month using the React Excel Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The worksheet lists employees and supervisors alongside daily attendance statuses. It calculates present, leave, and absent counts and displays unplanned and planned leave percentages."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null, "Highlight present, absent, leave, and weekend statuses with conditional formatting."),
                    React.createElement("li", null, "Use a dropdown list to validate daily attendance entries."),
                    React.createElement("li", null, "Calculate attendance summaries with Excel formulas."),
                    React.createElement("li", null, "Visualize counts and percentages with data bars."),
                    React.createElement("li", null, "Generate a date column for each day of the current month.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/conditional-formatting" }, "Conditional Formatting")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/data-validation" }, "Data Validation")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/formulas" }, "Formulas"))))));
    };
    return AttendanceTracker;
}(sample_base_1.SampleBase));
exports.AttendanceTracker = AttendanceTracker;
exports.default = AttendanceTracker;
