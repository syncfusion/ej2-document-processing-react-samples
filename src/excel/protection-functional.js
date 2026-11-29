"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateProtection = void 0;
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
function generateProtection(type) {
    var password = 'syncfusion';
    var workbook = ej2_xlsx_1.Workbook.create();
    var sheet = workbook.activeSheet;
    if (type === 'workbook') {
        sheet.cell('A1').value = 'Protected Workbook';
        sheet.cell('A1').style = { font: { bold: true, size: 14 } };
        sheet.cell('A3').value = "This workbook's structure is protected with the password \"".concat(password, "\".");
        sheet.cell('A4').value = 'Sheets cannot be inserted, deleted, renamed, hidden, or moved.';
        sheet.cell('A5').value = 'To unprotect it in Excel: Review > Protect Workbook, then enter the password.';
        sheet.cell('A7').value = 'Cell contents stay editable - only the workbook structure is locked.';
        workbook.protect(password, { lockStructure: true, lockWindows: true });
        sheet.setColumnWidth(1, 72);
        downloadWorkbook(workbook, 'WorkbookProtection.xlsx');
        return;
    }
    sheet.cell('A1').value = 'Protected Sheet';
    sheet.cell('A1').style = { font: { bold: true, size: 14 } };
    sheet.cell('A3').value = "This worksheet is protected with the password \"".concat(password, "\".");
    sheet.cell('A4').value = 'To unprotect it in Excel: Review > Unprotect Sheet, then enter the password.';
    sheet.cell('A6').value = 'Locked cell (cannot be edited while protection is on)';
    sheet.cell('A6').style = { protection: { locked: true } };
    sheet.cell('A7').value = 'Unlocked cell (open for input while protection is on)';
    sheet.cell('B7').style = { protection: { locked: false } };
    sheet.protect(password, { allowsSelectLockedCells: true, allowsSelectUnlockedCells: true, allowsFormatCells: true });
    sheet.setColumnWidth(1, 55);
    sheet.setColumnWidth(2, 16);
    downloadWorkbook(workbook, 'SheetProtection.xlsx');
}
exports.generateProtection = generateProtection;
var ProtectionFunctional = function () {
    var _a = React.useState('sheet'), type = _a[0], setType = _a[1];
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    return (React.createElement("div", null,
        React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
            React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                React.createElement("div", { className: "rowdiv" },
                    React.createElement("div", { className: "celldiv" },
                        React.createElement("table", { width: "100%" },
                            React.createElement("tbody", null,
                                React.createElement("tr", null,
                                    React.createElement("td", null,
                                        "Click the button to generate a password-protected Excel workbook using the React Excel Library. Choose sheet protection to restrict editing of worksheet content or workbook protection to prevent structural changes. The password for the generated workbook is ",
                                        React.createElement("strong", null, "syncfusion"),
                                        ".")),
                                React.createElement("tr", null,
                                    React.createElement("td", { style: { paddingTop: '12px', paddingBottom: '4px' } },
                                        React.createElement("div", { className: "xlsio-protection-options", style: { display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' } },
                                            React.createElement("span", { style: { fontWeight: 600, marginRight: '4px' } }, "Protection type:"),
                                            React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' } },
                                                React.createElement("input", { type: "radio", name: "protectionType", checked: type === 'sheet', onChange: function () { return setType('sheet'); } }),
                                                "Sheet Protection"),
                                            React.createElement("label", { style: { display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer' } },
                                                React.createElement("input", { type: "radio", name: "protectionType", checked: type === 'workbook', onChange: function () { return setType('workbook'); } }),
                                                "Workbook Protection")))),
                                React.createElement("tr", null,
                                    React.createElement("td", { align: "left" },
                                        React.createElement("br", null),
                                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "protectbtn", cssClass: "e-btn", content: "Generate Excel", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () {
                                                generateProtection(type);
                                            } }))))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates worksheet and workbook protection using the React Excel Library.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample shows how to protect an Excel workbook and its worksheets from unwanted changes. It covers password protection for workbook structure."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null, "Protect the workbook structure."),
                React.createElement("li", null, "Protect worksheets from unwanted changes."),
                React.createElement("li", null, "Set passwords for protected content."),
                React.createElement("li", null, "Lock or unlock selected cells."),
                React.createElement("li", null, "Allow specific actions on worksheets.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/worksheet-and-workbook-protection" }, "Worksheet and Workbook Protection")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/excel/excel-library/javascript/page-setup" }, "Page Setup"))))));
};
exports.default = ProtectionFunctional;
