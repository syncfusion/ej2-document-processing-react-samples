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
/**
 * Creates a multi-page job application PDF with form fields (fill/submit).
 */
var React = require("react");
var sample_base_1 = require("../common/sample-base");
var ej2_buttons_1 = require("@syncfusion/ej2-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var JobApplication = /** @class */ (function (_super) {
    __extends(JobApplication, _super);
    function JobApplication() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.createPDF = function () { return __awaiter(_this, void 0, void 0, function () {
            var document_1, page_1, form_1, normalFont_1, boldFont, titleFont, subTitleFont, tealBrush, blackBrush_1, blackPen, grayPen, whiteBrush, navyBrush, navyPen, graphics_1, y_1, titleY, pageWidth, leftMargin, rightMargin, innerWidth_1, fieldWidth, firstNameField, lastNameField, emailField, phoneField, positionField, eduOptions, eduOptions2, currentlyEmployedCheckbox, jobTitleField, employerField, salaryField, reasonField, dutiesField, page2, graphics2, y2, empTypeField, signatureField, dateField, termsCheckbox1, termsCheckbox2, termsCheckbox3, button;
            return __generator(this, function (_a) {
                // Main PDF generation routine: fetch image, create document, add pages and form fields, save.
                try {
                    document_1 = new ej2_pdf_1.PdfDocument();
                    page_1 = document_1.addPage();
                    form_1 = document_1.form;
                    normalFont_1 = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.regular);
                    boldFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10, ej2_pdf_1.PdfFontStyle.regular);
                    titleFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 17, ej2_pdf_1.PdfFontStyle.regular);
                    subTitleFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 9, ej2_pdf_1.PdfFontStyle.regular);
                    tealBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 128, b: 128 });
                    blackBrush_1 = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
                    blackPen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 0 }, 1);
                    grayPen = new ej2_pdf_1.PdfPen({ r: 102, g: 106, b: 109 }, 1);
                    whiteBrush = new ej2_pdf_1.PdfBrush({ r: 255, g: 255, b: 255 });
                    navyBrush = new ej2_pdf_1.PdfBrush({ r: 19, g: 43, b: 66 });
                    navyPen = new ej2_pdf_1.PdfPen({ r: 19, g: 43, b: 66 }, 1);
                    graphics_1 = page_1.graphics;
                    y_1 = 20;
                    // Title Section
                    graphics_1.drawRoundedRectangle({ x: 20, y: y_1, width: page_1.graphics.clientSize.width - 40, height: 55 }, 5, navyPen, navyBrush);
                    y_1 += 10;
                    titleY = y_1;
                    graphics_1.drawString('Job Application', titleFont, { x: 30, y: titleY, width: 300, height: 30 }, whiteBrush);
                    y_1 += 25;
                    graphics_1.drawString("We look forward to receiving your application. please fill in all required fields.", subTitleFont, { x: 30, y: y_1, width: 400, height: 30 }, tealBrush);
                    y_1 += 35;
                    // --- PERSONAL INFORMATION SECTION ---
                    // Section Header
                    graphics_1.drawRectangle({ x: 20, y: y_1, width: page_1.graphics.clientSize.width - 40, height: 20 }, tealBrush);
                    graphics_1.drawString('Personal Information', boldFont, { x: 25, y: y_1 + 3, width: 500, height: 20 }, whiteBrush);
                    y_1 += 35;
                    pageWidth = page_1.graphics.clientSize.width;
                    leftMargin = 20;
                    rightMargin = 20;
                    innerWidth_1 = pageWidth - leftMargin - rightMargin;
                    fieldWidth = innerWidth_1 / 2 - 5;
                    // First Name
                    graphics_1.drawString('First Name *', normalFont_1, { x: leftMargin, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    firstNameField = new ej2_pdf_1.PdfTextBoxField(page_1, 'FirstName', { x: leftMargin, y: y_1 + 15, width: fieldWidth, height: 20 });
                    firstNameField.setAppearance(true);
                    form_1.add(firstNameField);
                    // Last Name
                    graphics_1.drawString('Last Name *', normalFont_1, { x: leftMargin + fieldWidth + 10, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    lastNameField = new ej2_pdf_1.PdfTextBoxField(page_1, 'LastName', { x: leftMargin + fieldWidth + 10, y: y_1 + 15, width: fieldWidth, height: 20 });
                    lastNameField.setAppearance(true);
                    form_1.add(lastNameField);
                    y_1 += 50;
                    // Email Address
                    graphics_1.drawString('Email Address *', normalFont_1, { x: leftMargin, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    emailField = new ej2_pdf_1.PdfTextBoxField(page_1, 'Email', { x: leftMargin, y: y_1 + 15, width: fieldWidth, height: 20 });
                    emailField.setAppearance(true);
                    form_1.add(emailField);
                    // Business Phone
                    graphics_1.drawString('Business Phone', normalFont_1, { x: leftMargin + fieldWidth + 10, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    phoneField = new ej2_pdf_1.PdfTextBoxField(page_1, 'Phone', { x: leftMargin + fieldWidth + 10, y: y_1 + 15, width: fieldWidth, height: 20 });
                    phoneField.setAppearance(true);
                    form_1.add(phoneField);
                    y_1 += 50;
                    // Position Applied For
                    graphics_1.drawString('Position Applied For *', normalFont_1, { x: 20, y: y_1, width: 430, height: 15 }, blackBrush_1);
                    positionField = new ej2_pdf_1.PdfComboBoxField(page_1, 'Position', { x: 20, y: y_1 + 15, width: fieldWidth, height: 20 });
                    positionField.addItem(new ej2_pdf_1.PdfListFieldItem('-- Select a role --', 'SR'));
                    positionField.addItem(new ej2_pdf_1.PdfListFieldItem('Software Engineer', 'SE'));
                    positionField.addItem(new ej2_pdf_1.PdfListFieldItem('Senior Developer', 'SD'));
                    positionField.addItem(new ej2_pdf_1.PdfListFieldItem('Project Manager', 'PM'));
                    positionField.addItem(new ej2_pdf_1.PdfListFieldItem('QA Engineer', 'QA'));
                    positionField.selectedIndex = 0;
                    positionField.editable = true;
                    positionField.setAppearance(true);
                    form_1.add(positionField);
                    y_1 += 55;
                    // --- EDUCATION SECTION ---
                    graphics_1.drawLine(grayPen, { x: 20, y: y_1 }, { x: page_1.graphics.clientSize.width - 20, y: y_1 });
                    y_1 += 20;
                    graphics_1.drawRectangle({ x: 20, y: y_1, width: page_1.graphics.clientSize.width - 40, height: 20 }, tealBrush);
                    graphics_1.drawString('Education', boldFont, { x: 25, y: y_1 + 3, width: 500, height: 20 }, whiteBrush);
                    y_1 += 35;
                    graphics_1.drawString('Please select the highest level of education you have completed.', normalFont_1, { x: 20, y: y_1, width: 520, height: 15 }, blackBrush_1);
                    y_1 += 30;
                    eduOptions = [
                        { name: 'AssociateDegree', label: 'Associate Degree', x: 20 },
                        { name: 'BachelorDegree', label: 'Bachelor\'s Degree', x: 210 },
                        { name: 'CollegeDiploma', label: 'College / Diploma', x: 390 }
                    ];
                    eduOptions.forEach(function (option) {
                        var checkBox = new ej2_pdf_1.PdfCheckBoxField(option.name, { x: option.x, y: y_1, width: 15, height: 15 }, page_1);
                        checkBox.setAppearance(true);
                        form_1.add(checkBox);
                        graphics_1.drawString(option.label, normalFont_1, { x: option.x + 20, y: y_1, width: 150, height: 15 }, blackBrush_1);
                    });
                    y_1 += 35;
                    eduOptions2 = [
                        { name: 'Postgraduate', label: 'Postgraduate (PG)', x: 20 },
                        { name: 'MBA', label: 'MBA', x: 210 }
                    ];
                    eduOptions2.forEach(function (option) {
                        var checkBox = new ej2_pdf_1.PdfCheckBoxField(option.name, { x: option.x, y: y_1, width: 15, height: 15 }, page_1);
                        checkBox.checked = false;
                        checkBox.setAppearance(true);
                        form_1.add(checkBox);
                        graphics_1.drawString(option.label, normalFont_1, { x: option.x + 20, y: y_1, width: 150, height: 15 }, blackBrush_1);
                    });
                    y_1 += 35;
                    // --- EMPLOYMENT HISTORY SECTION ---
                    graphics_1.drawLine(grayPen, { x: 20, y: y_1 }, { x: page_1.graphics.clientSize.width - 20, y: y_1 });
                    y_1 += 20;
                    graphics_1.drawRectangle({ x: 20, y: y_1, width: page_1.graphics.clientSize.width - 40, height: 20 }, tealBrush);
                    graphics_1.drawString('Employment History', boldFont, { x: 25, y: y_1 + 3, width: 500, height: 20 }, whiteBrush);
                    y_1 += 35;
                    graphics_1.drawString('List your most recent position first.', normalFont_1, { x: 20, y: y_1, width: 520, height: 15 }, blackBrush_1);
                    y_1 += 25;
                    currentlyEmployedCheckbox = new ej2_pdf_1.PdfCheckBoxField('CurrentlyEmployed', { x: 20, y: y_1, width: 15, height: 15 }, page_1);
                    currentlyEmployedCheckbox.setAppearance(true);
                    form_1.add(currentlyEmployedCheckbox);
                    graphics_1.drawString('I am currently employed at this company', normalFont_1, { x: 40, y: y_1, width: 440, height: 15 }, blackBrush_1);
                    y_1 += 35;
                    // Job Title
                    graphics_1.drawString('Job Title *', normalFont_1, { x: leftMargin, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    jobTitleField = new ej2_pdf_1.PdfTextBoxField(page_1, 'JobTitle', { x: leftMargin, y: y_1 + 15, width: fieldWidth, height: 20 });
                    jobTitleField.setAppearance(true);
                    form_1.add(jobTitleField);
                    // Employer
                    graphics_1.drawString('Employer *', normalFont_1, { x: leftMargin + fieldWidth + 10, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    employerField = new ej2_pdf_1.PdfTextBoxField(page_1, 'Employer', { x: leftMargin + fieldWidth + 10, y: y_1 + 15, width: fieldWidth, height: 20 });
                    employerField.setAppearance(true);
                    form_1.add(employerField);
                    y_1 += 50;
                    // Annual Salary
                    graphics_1.drawString('Annual Salary', normalFont_1, { x: leftMargin, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    salaryField = new ej2_pdf_1.PdfTextBoxField(page_1, 'Salary', { x: leftMargin, y: y_1 + 15, width: fieldWidth, height: 20 });
                    salaryField.setAppearance(true);
                    form_1.add(salaryField);
                    // Reason for Leaving
                    graphics_1.drawString('Reason for Leaving', normalFont_1, { x: leftMargin + fieldWidth + 10, y: y_1, width: fieldWidth, height: 15 }, blackBrush_1);
                    reasonField = new ej2_pdf_1.PdfTextBoxField(page_1, 'ReasonForLeaving', { x: leftMargin + fieldWidth + 10, y: y_1 + 15, width: fieldWidth, height: 20 });
                    reasonField.setAppearance(true);
                    form_1.add(reasonField);
                    y_1 += 50;
                    // Key Duties and Responsibilities
                    graphics_1.drawString('Key Duties & Responsibilities *', normalFont_1, { x: 20, y: y_1, width: innerWidth_1, height: 15 }, blackBrush_1);
                    dutiesField = new ej2_pdf_1.PdfTextBoxField(page_1, 'Duties', { x: 20, y: y_1 + 15, width: innerWidth_1, height: 60 });
                    dutiesField.multiLine = true;
                    dutiesField.setAppearance(true);
                    form_1.add(dutiesField);
                    y_1 += 85;
                    page2 = document_1.addPage();
                    graphics2 = page2.graphics;
                    y2 = 20;
                    // Employment Type
                    graphics2.drawString('Employment Type', normalFont_1, { x: 20, y: y2, width: fieldWidth, height: 15 }, blackBrush_1);
                    y2 += 25;
                    empTypeField = new ej2_pdf_1.PdfComboBoxField(page2, 'EmploymentType', { x: 20, y: y2, width: fieldWidth, height: 20 });
                    empTypeField.addItem(new ej2_pdf_1.PdfListFieldItem('-- Select --', 'Select'));
                    empTypeField.addItem(new ej2_pdf_1.PdfListFieldItem('Full-Time', 'FT'));
                    empTypeField.addItem(new ej2_pdf_1.PdfListFieldItem('Part-Time', 'PT'));
                    empTypeField.addItem(new ej2_pdf_1.PdfListFieldItem('Contract', 'C'));
                    empTypeField.addItem(new ej2_pdf_1.PdfListFieldItem('Temporary', 'T'));
                    empTypeField.selectedIndex = 0;
                    empTypeField.editable = true;
                    empTypeField.setAppearance(true);
                    form_1.add(empTypeField);
                    y2 += 40;
                    // --- DECLARATION & SIGNATURE SECTION ---
                    graphics2.drawLine(grayPen, { x: 20, y: y2 }, { x: page_1.graphics.clientSize.width - 20, y: y2 });
                    y2 += 20;
                    graphics2.drawRectangle({ x: 20, y: y2, width: page2.graphics.clientSize.width - 40, height: 20 }, tealBrush);
                    graphics2.drawString('Declaration & Signature', boldFont, { x: 25, y: y2 + 3, width: 500, height: 20 }, whiteBrush);
                    y2 += 35;
                    // Declaration box
                    graphics2.drawRectangle({ x: 20, y: y2, width: page_1.graphics.clientSize.width - 40, height: 55 }, new ej2_pdf_1.PdfBrush({ r: 220, g: 240, b: 255 }));
                    graphics2.drawString('I declare that all information provided in this application is true, accurate, and complete. I understand that any misrepresentation or omission of information may result in disqualification from consideration or, if employed, dismissal. I consent to the collection and processing of my personal data for recruitment purposes.', normalFont_1, { x: 25, y: y2 + 5, width: innerWidth_1, height: 70 }, blackBrush_1);
                    y2 += 75;
                    // Applicant Signature Section
                    graphics2.drawString('Applicant Signature *', boldFont, { x: leftMargin, y: y2, width: fieldWidth, height: 15 }, blackBrush_1);
                    signatureField = new ej2_pdf_1.PdfSignatureField(page2, 'ApplicantSignature', { x: leftMargin, y: y2 + 15, width: fieldWidth, height: 40 });
                    signatureField.setAppearance(true);
                    form_1.add(signatureField);
                    // Date Section
                    graphics2.drawString('Date *', boldFont, { x: leftMargin + fieldWidth + 10, y: y2, width: fieldWidth, height: 15 }, blackBrush_1);
                    dateField = new ej2_pdf_1.PdfTextBoxField(page2, 'SignatureDate', { x: leftMargin + fieldWidth + 10, y: y2 + 15, width: fieldWidth, height: 40 });
                    dateField.setAppearance(true);
                    form_1.add(dateField);
                    y2 += 75;
                    // Line separator
                    graphics2.drawLine(grayPen, { x: 20, y: y2 }, { x: page_1.graphics.clientSize.width - 20, y: y2 });
                    y2 += 20;
                    // Additional Terms Section
                    graphics2.drawRectangle({ x: 20, y: y2, width: innerWidth_1, height: 20 }, tealBrush);
                    graphics2.drawString('Additional Terms & Conditions', boldFont, { x: 25, y: y2 + 3, width: innerWidth_1, height: 20 }, whiteBrush);
                    y2 += 40;
                    termsCheckbox1 = new ej2_pdf_1.PdfCheckBoxField('TermsAgree', { x: 20, y: y2, width: 15, height: 15 }, page2);
                    termsCheckbox1.setAppearance(true);
                    form_1.add(termsCheckbox1);
                    graphics2.drawString('I agree to the terms and conditions of employment', normalFont_1, { x: 40, y: y2, width: 460, height: 15 }, blackBrush_1);
                    y2 += 35;
                    termsCheckbox2 = new ej2_pdf_1.PdfCheckBoxField('BackgroundCheck', { x: 20, y: y2, width: 15, height: 15 }, page2);
                    termsCheckbox2.setAppearance(true);
                    form_1.add(termsCheckbox2);
                    graphics2.drawString('I authorize background check and reference verification', normalFont_1, { x: 40, y: y2, width: 460, height: 15 }, blackBrush_1);
                    y2 += 35;
                    termsCheckbox3 = new ej2_pdf_1.PdfCheckBoxField('PrivacyPolicy', { x: 20, y: y2, width: 15, height: 15 }, page2);
                    termsCheckbox3.setAppearance(true);
                    form_1.add(termsCheckbox3);
                    graphics2.drawString('I have read and accepted the Privacy Policy', normalFont_1, { x: 40, y: y2, width: 460, height: 15 }, blackBrush_1);
                    y2 += 35;
                    // Submission information
                    graphics2.drawLine(grayPen, { x: 20, y: y2 }, { x: page_1.graphics.clientSize.width - 20, y: y2 });
                    y2 += 20;
                    graphics2.drawString('* Required field', normalFont_1, { x: 20, y: y2, width: 200, height: 15 }, blackBrush_1);
                    y2 += 35;
                    button = new ej2_pdf_1.PdfButtonField(page2, 'Submit', { x: 350, y: y2 + 6, width: 130, height: 30 });
                    button.font = boldFont;
                    button.text = 'Submit Application';
                    button.color = { r: 255, g: 255, b: 255 };
                    button.borderColor = { r: 34, g: 139, b: 34 };
                    button.backColor = { r: 34, g: 139, b: 34 };
                    button.setAppearance(true);
                    form_1.add(button);
                    // Save document
                    document_1.save('JobApplication.pdf');
                    document_1.destroy();
                }
                catch (err) {
                    // Log any error that occurs during PDF generation/fetch.
                    console.error('Generate PDF failed:', err);
                }
                return [2 /*return*/];
            });
        }); };
        return _this;
    }
    JobApplication.prototype.componentDidMount = function () {
        // Initialize the UI button after mount and wire up the click handler to generate the PDF.
        var generateBtn = new ej2_buttons_1.Button();
        generateBtn.appendTo('#generatebtn');
        generateBtn.element.onclick = this.createPDF;
    };
    JobApplication.prototype.render = function () {
        // Render UI: descriptive text and the Generate PDF button target.
        return (React.createElement("div", null,
            React.createElement("div", { className: "control-section" },
                React.createElement("table", { width: "100%" },
                    React.createElement("tbody", null,
                        React.createElement("tr", null,
                            React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                        React.createElement("tr", null,
                            React.createElement("td", { align: 'left' },
                                React.createElement("br", null),
                                React.createElement("input", { id: "generatebtn", type: "button", className: "e-btn", defaultValue: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' } })))))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                "This sample demonstrates the creation of a job application form from the scratch using",
                React.createElement("a", { href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields" }, " form fields."),
                "The user can fill the online job application, then download as a PDF."),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates creating professional job application forms using the Syncfusion JavaScript PDF Library. It showcases how to design and build form-based documents with various input fields, validation rules, and professional layouts. The sample demonstrates how to create structured forms that can be filled, submitted, and processed for recruitment, enrollment, and other form-based workflows."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Form field creation"),
                        " - Create comprehensive forms with text fields, checkboxes, radio buttons, and dropdown lists."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Professional form layout"),
                        " - Design organized forms with proper spacing, sections, and visual hierarchy."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Validation rules"),
                        " - Set field validation to ensure data quality and completeness."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Pre-filled forms"),
                        " - Populate forms with default values and pre-filled information."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multi-section forms"),
                        " - Create complex forms with multiple sections and conditional fields.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields" }, "Form Fields")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#creating-a-new-pdf-form" }, "Creating New PDF Form"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return JobApplication;
}(sample_base_1.SampleBase));
exports.default = JobApplication;
