import * as React from 'react';
import { SampleBase } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { WordDocument, ParagraphAlignment, TextRange } from '@syncfusion/ej2-docx';
import { MathFunctionType, MathScriptType, MathStyleType } from '@syncfusion/ej2-office-common';
async function generate() {
    const doc = WordDocument.create();
    const section = doc.lastSection;
    let paragraph = section.body.appendParagraph();
    const textRange = paragraph.appendText('Mathematical equations');
    textRange.characterFormat.fontSize = 28;
    paragraph.paragraphFormat.horizontalAlignment = ParagraphAlignment.Center;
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
}
/** Adds descriptive text and returns a new paragraph for an equation. */
function addParagraph(section, text) {
    const description = section.body.appendParagraph();
    description.appendText(text);
    description.paragraphFormat.afterSpacing = 12;
    description.paragraphFormat.beforeSpacing = 12;
    const equationParagraph = section.body.appendParagraph();
    equationParagraph.paragraphFormat.afterSpacing = 12;
    return equationParagraph;
}
/** Adds a native TextRange to an Office Math equation. */
function addMathText(document, officeMath, text) {
    const runElement = officeMath.functions.add(MathFunctionType.RunElement);
    const run = new TextRange(document);
    runElement.item = run;
    run.text = text;
    return runElement;
}
/** Adds a subscript or superscript function. */
function addMathScript(officeMath, scriptType) {
    const script = officeMath.functions.add(MathFunctionType.SubSuperscript);
    script.scriptType = scriptType;
    return script;
}
/** Adds an accent equation. */
function addMathAccent(document, officeMath, accentCharacter, text) {
    const accent = officeMath.functions.add(MathFunctionType.Accent);
    accent.accentCharacter = accentCharacter;
    addMathText(document, accent.equation, text);
}
/** Creates an expansion of the sum (1 + x) to the power of n. */
function createSumToThePowerOfN(document, paragraph) {
    const math = paragraph.appendMath();
    let officeMath = math.mathParagraph.maths.add();
    let script = addMathScript(officeMath, MathScriptType.Superscript);
    const delimiter = script.equation.functions.add(MathFunctionType.Delimiter);
    officeMath = delimiter.equations.add();
    addMathText(document, officeMath, '1+x');
    addMathText(document, script.script, 'n');
    officeMath = math.mathParagraph.maths.add();
    addMathText(document, officeMath, '=1+');
    let fraction = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'nx');
    addMathText(document, fraction.denominator, '1!');
    officeMath = math.mathParagraph.maths.add();
    addMathText(document, officeMath, '+');
    fraction = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'n');
    const numeratorDelimiter = fraction.numerator.functions.add(MathFunctionType.Delimiter);
    addMathText(document, numeratorDelimiter.equations.add(), 'n-1');
    script = fraction.numerator.functions.add(MathFunctionType.SubSuperscript);
    script.scriptType = MathScriptType.Superscript;
    addMathText(document, script.equation, 'x');
    addMathText(document, script.script, '2');
    addMathText(document, fraction.denominator, '2!');
    addMathText(document, math.mathParagraph.maths.add(), '+...');
}
/** Creates a Fourier series equation. */
function createFourierSeries(document, paragraph) {
    const math = paragraph.appendMath();
    let officeMath = math.mathParagraph.maths.add();
    addMathText(document, officeMath, 'f');
    let delimiter = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.Delimiter);
    addMathText(document, delimiter.equations.add(), 'x');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    let script = addMathScript(math.mathParagraph.maths.add(), MathScriptType.Subscript);
    addMathText(document, script.equation, 'a');
    addMathText(document, script.script, '0');
    addMathText(document, math.mathParagraph.maths.add(), '+');
    const nArray = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.NArray);
    nArray.nArrayCharacter = '∑';
    nArray.hasGrow = true;
    addMathText(document, nArray.subscript, 'n=1');
    addMathText(document, nArray.superscript, '∞');
    delimiter = nArray.equation.functions.add(MathFunctionType.Delimiter);
    officeMath = delimiter.equations.add();
    script = addMathScript(officeMath, MathScriptType.Subscript);
    addMathText(document, script.equation, 'a');
    addMathText(document, script.script, 'n');
    let mathFunction = officeMath.functions.add(MathFunctionType.Function);
    let run = addMathText(document, mathFunction.functionName, 'cos');
    run.mathFormat.style = MathStyleType.Regular;
    let fraction = mathFunction.equation.functions.add(MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'nπx');
    addMathText(document, fraction.denominator, 'L');
    addMathText(document, officeMath, '+');
    script = addMathScript(officeMath, MathScriptType.Subscript);
    addMathText(document, script.equation, 'b');
    addMathText(document, script.script, 'n');
    mathFunction = officeMath.functions.add(MathFunctionType.Function);
    run = addMathText(document, mathFunction.functionName, 'sin');
    run.mathFormat.style = MathStyleType.Regular;
    fraction = mathFunction.equation.functions.add(MathFunctionType.Fraction);
    addMathText(document, fraction.numerator, 'nπx');
    addMathText(document, fraction.denominator, 'L');
}
/** Creates an expansion of the triple scalar product. */
function createTripleScalarProduct(document, paragraph) {
    const math = paragraph.appendMath();
    let officeMath = math.mathParagraph.maths.add();
    let run = addMathText(document, officeMath, 'A·B×C');
    run.mathFormat.style = MathStyleType.Bold;
    run = addMathText(document, officeMath, '=');
    run.mathFormat.style = MathStyleType.Bold;
    run = addMathText(document, officeMath, 'A×B·C');
    run.mathFormat.style = MathStyleType.Bold;
    addMathText(document, officeMath, '=');
    const delimiter = officeMath.functions.add(MathFunctionType.Delimiter);
    delimiter.beginCharacter = '|';
    delimiter.endCharacter = '|';
    officeMath = delimiter.equations.add();
    const matrix = officeMath.functions.add(MathFunctionType.Matrix);
    matrix.columns.add();
    matrix.columns.add();
    matrix.columns.add();
    addMatrixRowValues(document, matrix.rows.add(), 'A');
    addMatrixRowValues(document, matrix.rows.add(), 'B');
    addMatrixRowValues(document, matrix.rows.add(), 'C');
}
/** Creates a vector relation equation. */
function createVectorRelation(document, paragraph) {
    const math = paragraph.appendMath();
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
    const math = paragraph.appendMath();
    let run = addMathText(document, math.mathParagraph.maths.add(), 'Γ');
    run.mathFormat.style = MathStyleType.Regular;
    let delimiter = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.Delimiter);
    addMathText(document, delimiter.equations.add(), 'z');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    let nArray = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.NArray);
    nArray.nArrayCharacter = '∫';
    addMathText(document, nArray.subscript, '0');
    addMathText(document, nArray.superscript, '∞');
    let script = addMathScript(nArray.equation, MathScriptType.Superscript);
    addMathText(document, script.equation, 't');
    addMathText(document, script.script, 'z-1');
    script = addMathScript(nArray.equation, MathScriptType.Superscript);
    addMathText(document, script.equation, 'e');
    addMathText(document, script.script, '-t');
    addMathText(document, nArray.equation, 'dt');
    addMathText(document, math.mathParagraph.maths.add(), '=');
    const fraction = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.Fraction);
    script = addMathScript(fraction.numerator, MathScriptType.Superscript);
    addMathText(document, script.equation, 'e');
    addMathText(document, script.script, '-γz');
    addMathText(document, fraction.denominator, 'z');
    nArray = math.mathParagraph.maths
        .add()
        .functions.add(MathFunctionType.NArray);
    nArray.nArrayCharacter = '∏';
    addMathText(document, nArray.subscript, 'k=1');
    addMathText(document, nArray.superscript, '∞');
    script = addMathScript(nArray.equation, MathScriptType.Superscript);
    delimiter = script.equation.functions.add(MathFunctionType.Delimiter);
    const argument = delimiter.equations.add();
    addMathText(document, argument, '1+');
    const productFraction = argument.functions.add(MathFunctionType.Fraction);
    addMathText(document, productFraction.numerator, 'z');
    addMathText(document, productFraction.denominator, 'k');
    addMathText(document, script.script, '-1');
    script = addMathScript(nArray.equation, MathScriptType.Superscript);
    addMathText(document, script.equation, 'e');
    addMathText(document, script.script, 'z/k');
    addMathText(document, math.mathParagraph.maths.add(), ',');
    run = addMathText(document, math.mathParagraph.maths.add(), '  ');
    run.mathFormat.style = MathStyleType.Regular;
    addMathText(document, math.mathParagraph.maths.add(), 'γ');
    addMathText(document, math.mathParagraph.maths.add(), '≈0.577216');
}
/** Adds subscript values to one row of the triple-product matrix. */
function addMatrixRowValues(document, row, text) {
    const subscripts = ['x', 'y', 'z'];
    for (let index = 0; index < 3; index++) {
        const cell = row.arguments.getItem(index);
        const script = addMathScript(cell, MathScriptType.Subscript);
        addMathText(document, script.equation, text);
        addMathText(document, script.script, subscripts[index]);
    }
}
export default class CreateEquation extends SampleBase {
    constructor() {
        super(...arguments);
        this.generate = () => {
            generate();
        };
    }
    render() {
        return (<div>
            <div className="control-section" style={{ height: 'calc(100vh - 230px)' }}>
                <div className="tablediv" style={{ fontSize: '14px' }}>
                    <div className="rowdiv">
                        <div className="celldiv">
                            <table width="100%">
                                <tbody>
                                    <tr>
                                        <td>Click the button to view the Word document generated by JavaScript Word Library. Please note that Microsoft Word Viewer or Microsoft Word is required to view the resultant Word document.</td>
                                    </tr>
                                    <tr>
                                        <td align="left">
                                            <br />
                                            <ButtonComponent id="wordCreateEquationBtn" cssClass="e-btn" content="Generate Document" style={{ width: '150px', textTransform: 'capitalize' }} onClick={() => { generate().catch((err) => { console.error('Generate DOCX failed:', err); }); }}/>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <div id="action-description">
                <p>This sample demonstrates how to create a Word document with mathematical equations using Syncfusion JavaScript Word Library.</p>
            </div>
            <div id="description">
                <p>This sample creates a Word document containing mathematical equations such as a binomial expansion, a Fourier series, a triple scalar product, the gamma function and a vector relation, built with fractions, scripts, n-ary operators, delimiters, matrices and accents using the Syncfusion JavaScript Word Library.</p>

                <p><strong>Key Features</strong></p>
                <ul>
                    <li><strong>Equation building blocks</strong> — fractions, sub/superscripts, n-ary operators, delimiters, matrices and accents.</li>
                    <li><strong>Math formatting</strong> — apply regular or bold math styles to runs.</li>
                    <li><strong>Native equations</strong> — appended with <code>paragraph.appendMath</code>.</li>
                </ul>

                <p><strong>Documentation Links</strong></p>
                <ul>
                    <li><a target="_blank" href="https://help.syncfusion.com/document-processing/word/word-library/javascript/working-with-mathematical-equation">Working with Mathematical Equation</a></li>
                </ul>
            </div>
        </div>);
    }
}
