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
var ej2_office_common_1 = require("@syncfusion/ej2-office-common");
function generate() {
    return __awaiter(this, void 0, void 0, function () {
        var doc, section, paragraph, textRange;
        return __generator(this, function (_a) {
            doc = ej2_docx_1.WordDocument.create();
            section = doc.lastSection;
            paragraph = section.body.appendParagraph();
            textRange = paragraph.appendText('Mathematical equations');
            textRange.characterFormat.fontSize = 28;
            paragraph.paragraphFormat.horizontalAlignment = ej2_docx_1.ParagraphAlignment.Center;
            paragraph.paragraphFormat.afterSpacing = 12;
            paragraph = addParagraph(section, 'This is an expansion of the sum (1+X) to the power of n.');
            createSumToThePowerOfN(doc, paragraph);
            paragraph = addParagraph(section, 'This is a Fourier series for the function of period 2L');
            createFourierSeries(doc, paragraph);
            paragraph = addParagraph(section, 'This is an expansion of triple scalar product');
            createTripleScalarProduct(doc, paragraph);
            paragraph = addParagraph(section, 'This is an expansion of gamma function');
            createGammaFunction(doc, paragraph);
            paragraph = addParagraph(section, 'This is an expansion of vector relation');
            createVectorRelation(doc, paragraph);
            doc.save('MathematicalEquations.docx');
            return [2 /*return*/];
        });
    });
}
/** Adds descriptive text and returns a new paragraph for an equation. */
function addParagraph(section, text) {
    var description = section.body.appendParagraph();
    description.appendText(text);
    description.paragraphFormat.afterSpacing = 12;
    description.paragraphFormat.beforeSpacing = 12;
    var equationParagraph = section.body.appendParagraph();
    equationParagraph.paragraphFormat.afterSpacing = 12;
    return equationParagraph;
}
/** Adds a native TextRange to an Office Math equation. */
function addMathText(document, officeMath, text) {
    var runElement = officeMath.functions.add(ej2_office_common_1.MathFunctionType.RunElement);
    var run = new ej2_docx_1.TextRange(document);
    runElement.item = run;
    run.text = text;
    return runElement;
}
/** Adds a subscript or superscript function. */
function addMathScript(officeMath, scriptType) {
    var script = officeMath.functions.add(ej2_office_common_1.MathFunctionType.SubSuperscript);
    script.scriptType = scriptType;
    return script;
}
/** Adds an accent equation. */
function addMathAccent(document, officeMath, accentCharacter, text) {
    var accent = officeMath.functions.add(ej2_office_common_1.MathFunctionType.Accent);
    accent.accentCharacter = accentCharacter;
    addMathText(document, accent.equation, text);
}
/** Creates an expansion of the sum (1 + x) to the power of n. */
function createSumToThePowerOfN(document, paragraph) {
    var math = paragraph.appendMath();
    var officeMath = math.mathParagraph.maths.add();
    var script = addMathScript(officeMath, ej2_office_common_1.MathScriptType.Superscript);
    var delimiter = script.equation.functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    officeMath = delimiter.equations.add();
    addMathText(document, officeMath, '1+x');
    addMathText(document, script.script, 'n');
    officeMath = math.mathParagraph.maths.add();
    addMathText(document, officeMath, '=1+');
    var fraction = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'nx');
    addMathText(document, fraction.denominator, '1!');
    officeMath = math.mathParagraph.maths.add();
    addMathText(document, officeMath, '+');
    fraction = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'n');
    var numeratorDelimiter = fraction.numerator.functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    addMathText(document, numeratorDelimiter.equations.add(), 'n-1');
    script = fraction.numerator.functions.add(ej2_office_common_1.MathFunctionType.SubSuperscript);
    script.scriptType = ej2_office_common_1.MathScriptType.Superscript;
    addMathText(document, script.equation, 'x');
    addMathText(document, script.script, '2');
    addMathText(document, fraction.denominator, '2!');
    addMathText(document, math.mathParagraph.maths.add(), '+...');
}
/** Creates a Fourier series equation. */
function createFourierSeries(document, paragraph) {
    var math = paragraph.appendMath();
    var officeMath = math.mathParagraph.maths.add();
    addMathText(document, officeMath, 'f');
    var delimiter = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    addMathText(document, delimiter.equations.add(), 'x');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    var script = addMathScript(math.mathParagraph.maths.add(), ej2_office_common_1.MathScriptType.Subscript);
    addMathText(document, script.equation, 'a');
    addMathText(document, script.script, '0');
    addMathText(document, math.mathParagraph.maths.add(), '+');
    var nArray = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.NArray);
    nArray.nArrayCharacter = '∑';
    nArray.hasGrow = true;
    addMathText(document, nArray.subscript, 'n=1');
    addMathText(document, nArray.superscript, '∞');
    delimiter = nArray.equation.functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    officeMath = delimiter.equations.add();
    script = addMathScript(officeMath, ej2_office_common_1.MathScriptType.Subscript);
    addMathText(document, script.equation, 'a');
    addMathText(document, script.script, 'n');
    var mathFunction = officeMath.functions.add(ej2_office_common_1.MathFunctionType.Function);
    var run = addMathText(document, mathFunction.functionName, 'cos');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Regular;
    var fraction = mathFunction.equation.functions.add(ej2_office_common_1.MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'nπx');
    addMathText(document, fraction.denominator, 'L');
    addMathText(document, officeMath, '+');
    script = addMathScript(officeMath, ej2_office_common_1.MathScriptType.Subscript);
    addMathText(document, script.equation, 'b');
    addMathText(document, script.script, 'n');
    mathFunction = officeMath.functions.add(ej2_office_common_1.MathFunctionType.Function);
    run = addMathText(document, mathFunction.functionName, 'sin');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Regular;
    fraction = mathFunction.equation.functions.add(ej2_office_common_1.MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'nπx');
    addMathText(document, fraction.denominator, 'L');
}
/** Creates an expansion of the triple scalar product. */
function createTripleScalarProduct(document, paragraph) {
    var math = paragraph.appendMath();
    var officeMath = math.mathParagraph.maths.add();
    var run = addMathText(document, officeMath, 'A·B×C');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Bold;
    run = addMathText(document, officeMath, '=');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Bold;
    run = addMathText(document, officeMath, 'A×B·C');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Bold;
    addMathText(document, officeMath, '=');
    var delimiter = officeMath.functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    delimiter.beginCharacter = '|';
    delimiter.endCharacter = '|';
    officeMath = delimiter.equations.add();
    var matrix = officeMath.functions.add(ej2_office_common_1.MathFunctionType.Matrix);
    matrix.columns.add();
    matrix.columns.add();
    matrix.columns.add();
    addMatrixRowValues(document, matrix.rows.add(), 'A');
    addMatrixRowValues(document, matrix.rows.add(), 'B');
    addMatrixRowValues(document, matrix.rows.add(), 'C');
}
/** Creates a vector relation equation. */
function createVectorRelation(document, paragraph) {
    var math = paragraph.appendMath();
    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'A');
    addMathText(document, math.mathParagraph.maths.add(), '·');
    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'B');
    addMathText(document, math.mathParagraph.maths.add(), '×');
    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'C');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'A');
    addMathText(document, math.mathParagraph.maths.add(), '×');
    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'B');
    addMathText(document, math.mathParagraph.maths.add(), '·');
    addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'C');
}
/** Creates an expansion of the gamma function. */
function createGammaFunction(document, paragraph) {
    var math = paragraph.appendMath();
    var run = addMathText(document, math.mathParagraph.maths.add(), 'Γ');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Regular;
    var delimiter = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    addMathText(document, delimiter.equations.add(), 'z');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    var nArray = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.NArray);
    nArray.nArrayCharacter = '∫';
    addMathText(document, nArray.subscript, '0');
    addMathText(document, nArray.superscript, '∞');
    var script = addMathScript(nArray.equation, ej2_office_common_1.MathScriptType.Superscript);
    addMathText(document, script.equation, 't');
    addMathText(document, script.script, 'z-1');
    script = addMathScript(nArray.equation, ej2_office_common_1.MathScriptType.Superscript);
    addMathText(document, script.equation, 'e');
    addMathText(document, script.script, '-t');
    addMathText(document, nArray.equation, 'dt');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    var fraction = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.Fraction);
    script = addMathScript(fraction.numerator, ej2_office_common_1.MathScriptType.Superscript);
    addMathText(document, script.equation, 'e');
    addMathText(document, script.script, '-γz');
    addMathText(document, fraction.denominator, 'z');
    nArray = math.mathParagraph.maths
        .add()
        .functions.add(ej2_office_common_1.MathFunctionType.NArray);
    nArray.nArrayCharacter = '∏';
    addMathText(document, nArray.subscript, 'k=1');
    addMathText(document, nArray.superscript, '∞');
    script = addMathScript(nArray.equation, ej2_office_common_1.MathScriptType.Superscript);
    delimiter = script.equation.functions.add(ej2_office_common_1.MathFunctionType.Delimiter);
    var argument = delimiter.equations.add();
    addMathText(document, argument, '1+');
    var productFraction = argument.functions.add(ej2_office_common_1.MathFunctionType.Fraction);
    addMathText(document, productFraction.numerator, 'z');
    addMathText(document, productFraction.denominator, 'k');
    addMathText(document, script.script, '-1');
    script = addMathScript(nArray.equation, ej2_office_common_1.MathScriptType.Superscript);
    addMathText(document, script.equation, 'e');
    addMathText(document, script.script, 'z/k');
    addMathText(document, math.mathParagraph.maths.add(), ',');
    run = addMathText(document, math.mathParagraph.maths.add(), '  ');
    run.mathFormat.style = ej2_office_common_1.MathStyleType.Regular;
    addMathText(document, math.mathParagraph.maths.add(), 'γ');
    addMathText(document, math.mathParagraph.maths.add(), '≈0.577216');
}
/** Adds subscript values to one row of the triple-product matrix. */
function addMatrixRowValues(document, row, text) {
    var subscripts = ['x', 'y', 'z'];
    for (var index = 0; index < 3; index++) {
        var cell = row.arguments.getItem(index);
        var script = addMathScript(cell, ej2_office_common_1.MathScriptType.Subscript);
        addMathText(document, script.equation, text);
        addMathText(document, script.script, subscripts[index]);
    }
}
var CreateEquation = /** @class */ (function (_super) {
    __extends(CreateEquation, _super);
    function CreateEquation() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.generate = function () {
            generate();
        };
        return _this;
    }
    CreateEquation.prototype.render = function () {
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
                                            React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "wordCreateEquationBtn", cssClass: "e-btn", content: "Generate Document", style: { width: '150px', textTransform: 'capitalize' }, onClick: function () { generate().catch(function (err) { console.error('Generate DOCX failed:', err); }); } }))))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to create a Word document with mathematical equations using Syncfusion JavaScript Word Library.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample creates a Word document containing mathematical equations such as a binomial expansion, a Fourier series, a triple scalar product, the gamma function and a vector relation, built with fractions, scripts, n-ary operators, delimiters, matrices and accents using the Syncfusion JavaScript Word Library."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Equation building blocks"),
                        " \u2014 fractions, sub/superscripts, n-ary operators, delimiters, matrices and accents."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Math formatting"),
                        " \u2014 apply regular or bold math styles to runs."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Native equations"),
                        " \u2014 appended with ",
                        React.createElement("code", null, "paragraph.appendMath"),
                        ".")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-mathematical-equation" }, "Working with Mathematical Equation"))))));
    };
    return CreateEquation;
}(sample_base_1.SampleBase));
exports.default = CreateEquation;
