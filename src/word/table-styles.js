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
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_docx_1 = require("@syncfusion/ej2-docx");
var tableData = [
    ['Supplier ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'],
    ['1', 'Exotic Liquids', 'Charlotte Cooper', '49 Gilbert St.', 'London', 'UK'],
    ['2', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
    ['3', "Grandma Kelly's Homestead", 'Regina Murphy', '707 Oxford Rd.', 'Ann Arbor', 'USA'],
    ['4', 'Tokyo Traders', 'Yoshi Nagase', '9-8 Sekimai Musashino-shi', 'Tokyo', 'Japan'],
    ['5', "Cooperativa de Quesos 'Las Cabras'", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
    ['6', "Mayumi's", 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
    ['7', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
    ['8', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK'],
    ['9', 'PB Knäckebröd AB', 'Lars Peterson', 'Kaloadagatan 13', 'Göteborg', 'Sweden'],
    ['10', 'Refrescos Americanas LTDA', 'Carlos Diaz', 'Av. das Americanas 12.890', 'São Paulo', 'Brazil']
];
function generateTableStyles(builtIn) {
    var doc = ej2_docx_1.WordDocument.create();
    var section = doc.sections[0];
    var table = section.body.appendTable();
    table.resetCells(11, 6);
    for (var row = 0; row < tableData.length; row++) {
        for (var col = 0; col < tableData[row].length; col++) {
            table.rows[row].cells[col].appendParagraph().appendText(tableData[row][col]);
        }
    }
    if (builtIn) {
        table.applyStyle(ej2_docx_1.BuiltinTableStyle.LightShading);
    }
    else {
        var borderColor_1 = ej2_docx_1.Color.Black;
        var tableStyle = doc.addTableStyle('Tablestyle');
        tableStyle.tableProperties.rowStripe = 1;
        tableStyle.tableProperties.columnStripe = 1;
        tableStyle.tableProperties.leftIndent = 0;
        tableStyle.tableProperties.paddings.top = 0;
        tableStyle.tableProperties.paddings.bottom = 0;
        tableStyle.tableProperties.paddings.left = 5.4;
        tableStyle.tableProperties.paddings.right = 5.4;
        var borders = tableStyle.tableProperties.borders;
        borders.top.borderType = ej2_docx_1.BorderStyle.Single;
        borders.top.lineWidth = 1;
        borders.top.color = ej2_docx_1.Color.AliceBlue;
        [borders.bottom, borders.left, borders.right, borders.horizontal].forEach(function (edge) {
            edge.borderType = ej2_docx_1.BorderStyle.Single;
            edge.lineWidth = 1;
            edge.color = borderColor_1;
        });
        borders.space = 0;
        var firstRowStyle = tableStyle.conditionalFormattingStyles.add(ej2_docx_1.ConditionalFormattingType.FirstRow);
        firstRowStyle.characterFormat.bold = true;
        firstRowStyle.characterFormat.textColor = ej2_docx_1.Color.White;
        firstRowStyle.cellProperties.backgroundColor = ej2_docx_1.Color.Blue;
        var firstColumnStyle = tableStyle.conditionalFormattingStyles.add(ej2_docx_1.ConditionalFormattingType.FirstColumn);
        firstColumnStyle.characterFormat.bold = true;
        var oddRowBandingStyle = tableStyle.conditionalFormattingStyles.add(ej2_docx_1.ConditionalFormattingType.OddRowBand);
        oddRowBandingStyle.cellProperties.backgroundColor = ej2_docx_1.Color.WhiteSmoke;
        table.applyStyle('Tablestyle');
    }
    doc.save('TableStyles.docx');
}
var TableStyles = /** @class */ (function (_super) {
    __extends(TableStyles, _super);
    function TableStyles() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.state = { builtIn: true };
        _this.generate = function () {
            generateTableStyles(_this.state.builtIn);
        };
        return _this;
    }
    TableStyles.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section", style: { height: 'calc(100vh - 230px)' } },
                React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                    React.createElement("div", { className: "rowdiv" },
                        React.createElement("div", { className: "celldiv" },
                            React.createElement("div", { style: { marginTop: '10px', fontSize: '14px' } },
                                "Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document.",
                                React.createElement("div", { style: { marginTop: '10px' } },
                                    React.createElement("label", { style: { fontSize: '13px', fontWeight: 'normal' } },
                                        React.createElement("input", { type: "radio", name: "tableStyleGroup", checked: this.state.builtIn, onChange: function () { return _this.setState({ builtIn: true }); } }),
                                        " Built-In Styles"),
                                    "\u00A0",
                                    React.createElement("label", { style: { fontSize: '13px', fontWeight: 'normal' } },
                                        React.createElement("input", { type: "radio", name: "tableStyleGroup", checked: !this.state.builtIn, onChange: function () { return _this.setState({ builtIn: false }); } }),
                                        " Custom Styles"),
                                    React.createElement("div", { style: { marginTop: '8px' } },
                                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "createbtn", cssClass: "e-btn", content: "Generate Document", style: { textTransform: 'capitalize' }, onClick: this.generate })))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates applying built-in and custom table styles to a table using the JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "Choose ",
                    React.createElement("strong", null, "Built-In Styles"),
                    " to apply ",
                    React.createElement("code", null, "LightShading"),
                    ", or ",
                    React.createElement("strong", null, "Custom Styles"),
                    " to create a table style with borders, padding, and conditional formatting, then download the generated document."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Built-in table styles"),
                        " \u2014 apply a predefined style with ",
                        React.createElement("code", null, "table.applyStyle"),
                        "."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Custom table styles"),
                        " \u2014 define borders, padding, and conditional formatting, then apply the style by name.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-tables" }, "Working with Tables")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-paragraph#working-with-styles" }, "Working with Styles"))))));
    };
    return TableStyles;
}(sample_base_1.SampleBase));
exports.default = TableStyles;
