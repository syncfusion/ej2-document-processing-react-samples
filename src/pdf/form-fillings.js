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
exports.FormFillingsClass = void 0;
var React = require("react");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_calendars_1 = require("@syncfusion/ej2-react-calendars");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
// Remote template PDF that contains the form fields to fill.
var TEMPLATE_URL = 'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf';
// State options defined by the template's combo box field.
var stateOptions = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
var FormFillingsClass = /** @class */ (function (_super) {
    __extends(FormFillingsClass, _super);
    function FormFillingsClass(props) {
        var _this = _super.call(this, props) || this;
        // Downloads the template PDF, fills its form fields and adds both barcodes.
        _this.fillPdf = function (mode) { return __awaiter(_this, void 0, void 0, function () {
            var pdfBytes, values, applicationId, pdfDocument, form;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.state.busy) {
                            return [2 /*return*/];
                        }
                        this.setState({ busy: true });
                        return [4 /*yield*/, this.fetchAsUint8Array(TEMPLATE_URL)];
                    case 1:
                        pdfBytes = _a.sent();
                        values = this.getFormValues();
                        applicationId = this.createApplicationId();
                        pdfDocument = new ej2_pdf_1.PdfDocument(pdfBytes);
                        form = pdfDocument.form;
                        this.fillTemplateFields(form, values);
                        this.addApplicationTrackingSection(pdfDocument, form, applicationId, values.barcodeSymbology);
                        // Draw the form-data barcode directly on the PDF page before flattening.
                        this.addFormDataBarcode(pdfDocument, form, values);
                        if (mode === 'flatten') {
                            pdfDocument.flatten = true;
                        }
                        pdfDocument.save(mode === 'flatten' ? 'FormFillFlatten.pdf' : 'FormFillings.pdf');
                        pdfDocument.destroy();
                        this.setState({ busy: false });
                        return [2 /*return*/];
                }
            });
        }); };
        // Writes the input values into the template form fields by name.
        _this.fillTemplateFields = function (form, values) {
            var nameField = _this.findByName(form, 'name');
            if (nameField) {
                nameField.text = values.name;
                nameField.setAppearance(true);
            }
            var genderField = _this.findByName(form, 'gender');
            if (genderField) {
                if (values.gender === 'Male')
                    genderField.selectedIndex = 0;
                else if (values.gender === 'Other')
                    genderField.selectedIndex = 1;
                else
                    genderField.selectedIndex = 2;
                genderField.setAppearance(true);
            }
            var dobField = _this.findByName(form, 'dob');
            if (dobField) {
                dobField.text = values.dob;
                dobField.setAppearance(true);
            }
            var emailField = _this.findByName(form, 'email');
            if (emailField) {
                emailField.text = values.email;
                emailField.setAppearance(true);
            }
            var stateField = _this.findByName(form, 'state');
            if (stateField) {
                _this.selectComboBoxValue(stateField, values.state);
                stateField.setAppearance(true);
            }
            var newsletterField = _this.findByName(form, 'newsletter');
            if (newsletterField) {
                newsletterField.checked = values.newsletter;
                newsletterField.setAppearance(true);
            }
        };
        // Adds the application ID text field and its independent square barcode.
        _this.addApplicationTrackingSection = function (pdfDocument, form, applicationId, symbologyName) {
            var page = pdfDocument.getPage(0);
            var graphics = page.graphics;
            var labelX = 425;
            var valueX = 500;
            var applicationIdY = 268;
            var barcodeY = 295;
            var labelFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 9, ej2_pdf_1.PdfFontStyle.bold);
            var valueFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 9, ej2_pdf_1.PdfFontStyle.bold);
            var textBrush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
            graphics.drawString('Application ID :', labelFont, { x: labelX, y: applicationIdY, width: 80, height: 20 }, textBrush);
            // The application ID field is always flattened into page content.
            var applicationIdField = new ej2_pdf_1.PdfTextBoxField(page, 'ApplicationId', {
                x: valueX,
                y: applicationIdY - 4,
                width: 50,
                height: 20
            });
            applicationIdField.text = applicationId;
            applicationIdField.font = valueFont;
            applicationIdField.border.width = 0;
            applicationIdField.readOnly = true;
            applicationIdField.setAppearance(true);
            applicationIdField.flatten = true;
            form.add(applicationIdField);
            // Keep the Application ID barcode square for every selected symbology.
            var barcodeSettings = _this.getBarcodeSettings(symbologyName, 440, 280);
            var barcodeField = new ej2_pdf_1.PdfBarcodeField(page, 'ApplicationBarcode', barcodeSettings.bounds, {
                fields: ['ApplicationId'],
                valueFormat: ej2_pdf_1.PdfBarcodeValueFormat.TabDelimited,
                barcodeOptions: barcodeSettings.options
            });
            barcodeField.setAppearance(true);
            form.add(barcodeField);
        };
        // Adds a second barcode containing all current form values.
        _this.addFormDataBarcode = function (pdfDocument, form, values) {
            var page = pdfDocument.getPage(0);
            var graphics = page.graphics;
            var contentFont = new ej2_pdf_1.PdfStandardFont(ej2_pdf_1.PdfFontFamily.helvetica, 10);
            var brush = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
            var barcodeX = 225;
            var barcodeY = 670;
            var barcodeSize = 70;
            // Display the explanation beside the barcode as shown in the reference layout.
            graphics.drawString('Form data is encoded in this', contentFont, { x: 48, y: 676, width: 135, height: 12 }, brush);
            graphics.drawString('barcode. Scan to access', contentFont, { x: 48, y: 688, width: 135, height: 12 }, brush);
            graphics.drawString('the details.', contentFont, { x: 48, y: 700, width: 135, height: 12 }, brush);
            // QR, PDF417 and Data Matrix barcodes encode the values from the existing form fields.
            var barcodeSettings = _this.getFormDataBarcodeSettings(values.barcodeSymbology, barcodeX, barcodeY);
            var formDataBarcode = new ej2_pdf_1.PdfBarcodeField(page, 'FormDataBarcode', barcodeSettings.bounds, {
                fields: ['name', 'gender', 'dob', 'email', 'state', 'newsletter'],
                valueFormat: ej2_pdf_1.PdfBarcodeValueFormat.TabDelimited,
                barcodeOptions: barcodeSettings.options
            });
            formDataBarcode.setAppearance(true);
            formDataBarcode.flatten = true;
            form.add(formDataBarcode);
        };
        // Returns square Application ID barcode bounds and options for the selected symbology.
        _this.getBarcodeSettings = function (symbologyName, x, y) {
            if (symbologyName === 'PDF417') {
                return {
                    bounds: { x: x - 22, y: y + 10, width: 120, height: 45 },
                    options: { symbology: ej2_pdf_1.PdfBarcodeSymbology.PDF417, xDimention: 2 },
                };
            }
            if (symbologyName === 'DataMatrix') {
                return {
                    bounds: { x: x, y: y + 5, width: 80, height: 80 },
                    options: { symbology: ej2_pdf_1.PdfBarcodeSymbology.DataMatrix, xDimention: 4 },
                };
            }
            return {
                bounds: { x: x, y: y, width: 90, height: 90 },
                options: {
                    symbology: ej2_pdf_1.PdfBarcodeSymbology.QR,
                    xDimention: 4,
                    errorCorrectionLevel: ej2_pdf_1.PdfQRErrorCorrectionLevel.Medium,
                },
            };
        };
        // Returns the bounds and options for the form-data barcode.
        _this.getFormDataBarcodeSettings = function (symbologyName, x, y) {
            if (symbologyName === 'PDF417') {
                return {
                    bounds: { x: x, y: y, width: 150, height: 65 },
                    options: {
                        symbology: ej2_pdf_1.PdfBarcodeSymbology.PDF417,
                        xDimention: 1,
                        includeFieldNames: true,
                    },
                };
            }
            if (symbologyName === 'DataMatrix') {
                return {
                    bounds: { x: x - 5, y: 670, width: 80, height: 80 },
                    options: {
                        symbology: ej2_pdf_1.PdfBarcodeSymbology.DataMatrix,
                        xDimention: 4,
                        includeFieldNames: true,
                    },
                };
            }
            return {
                bounds: { x: x - 15, y: y - 2, width: 80, height: 80 },
                options: {
                    symbology: ej2_pdf_1.PdfBarcodeSymbology.QR,
                    xDimention: 2,
                    errorCorrectionLevel: ej2_pdf_1.PdfQRErrorCorrectionLevel.Medium,
                    includeFieldNames: true,
                },
            };
        };
        // Selects the combo box item matching the given value.
        _this.selectComboBoxValue = function (field, value) {
            var index = stateOptions.indexOf(value);
            if (index >= 0 && index < field.itemsCount) {
                field.selectedIndex = index;
            }
        };
        // Downloads the unfilled template PDF for viewing.
        _this.viewPdf = function () { return __awaiter(_this, void 0, void 0, function () {
            var pdfBytes;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.state.busy) {
                            return [2 /*return*/];
                        }
                        this.setState({ busy: true });
                        return [4 /*yield*/, this.fetchAsUint8Array(TEMPLATE_URL)];
                    case 1:
                        pdfBytes = _a.sent();
                        this.downloadBlob(new Blob([pdfBytes.buffer], { type: 'application/pdf' }), 'FormFillings.pdf');
                        this.setState({ busy: false });
                        return [2 /*return*/];
                }
            });
        }); };
        // Reads the current values of all input controls.
        _this.getFormValues = function () {
            var _a = _this.state, name = _a.name, gender = _a.gender, dobValue = _a.dobValue, email = _a.email, stateValue = _a.stateValue, barcodeSymbology = _a.barcodeSymbology, newsletter = _a.newsletter;
            var dob = '';
            if (dobValue) {
                dob = _this.pad(dobValue.getMonth() + 1) + '/' + _this.pad(dobValue.getDate()) + '/' + dobValue.getFullYear();
            }
            return {
                name: name,
                gender: gender || 'Male',
                dob: dob,
                email: email,
                state: stateValue || '',
                newsletter: newsletter,
                barcodeSymbology: barcodeSymbology || 'QR'
            };
        };
        // Creates a random six-digit application ID.
        _this.createApplicationId = function () {
            return Math.floor(100000 + Math.random() * 900000).toString();
        };
        // Pads single-digit numbers with a leading zero.
        _this.pad = function (value) {
            return value < 10 ? '0' + value : String(value);
        };
        // Finds a form field by its name.
        _this.findByName = function (form, name) {
            for (var index = 0; index < form.count; index++) {
                var field = form.fieldAt(index);
                if (field && field.name === name) {
                    return field;
                }
            }
            return undefined;
        };
        // Triggers a browser download for the given blob.
        _this.downloadBlob = function (blob, fileName) {
            var objectUrl = URL.createObjectURL(blob);
            var anchor = document.createElement('a');
            anchor.href = objectUrl;
            anchor.download = fileName;
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
            URL.revokeObjectURL(objectUrl);
        };
        // Fetches a URL and returns its content as raw bytes.
        _this.fetchAsUint8Array = function (url) { return __awaiter(_this, void 0, void 0, function () {
            var response, _a;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                    case 1:
                        response = _b.sent();
                        if (!response.ok) {
                            throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
                        }
                        _a = Uint8Array.bind;
                        return [4 /*yield*/, response.arrayBuffer()];
                    case 2: return [2 /*return*/, new (_a.apply(Uint8Array, [void 0, _b.sent()]))()];
                }
            });
        }); };
        // Initial form state (default values shown in UI).
        _this.state = {
            name: 'John Milton',
            gender: 'Male',
            dobValue: new Date(2012, 11, 5),
            email: 'john.milton@example.com',
            stateValue: 'Alabama',
            barcodeSymbology: 'QR',
            newsletter: false,
            busy: false
        };
        return _this;
    }
    // Render: form controls, action buttons and description text.
    FormFillingsClass.prototype.render = function () {
        var _this = this;
        var _a = this.state, name = _a.name, gender = _a.gender, dobValue = _a.dobValue, email = _a.email, stateValue = _a.stateValue, barcodeSymbology = _a.barcodeSymbology, newsletter = _a.newsletter, busy = _a.busy;
        return (React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "card" },
                React.createElement("p", { className: "description" }, "Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Name"),
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { type: "text", value: name, onChange: function (e) { return _this.setState({ name: e.target.value }); }, placeholder: "Enter your name", floatLabelType: "Auto" })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Gender"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ['Male', 'Female', 'Other'], value: gender, change: function (e) { return _this.setState({ gender: e.value }); }, placeholder: "Gender", floatLabelType: "Auto" })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Date of Birth"),
                    React.createElement(ej2_react_calendars_1.DatePickerComponent, { format: "yyyy-MM-dd", value: dobValue, change: function (e) { return _this.setState({ dobValue: e.value }); }, placeholder: "Date of Birth", floatLabelType: "Auto" })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Email ID"),
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { type: "email", value: email, onChange: function (e) { return _this.setState({ email: e.target.value }); }, placeholder: "Enter your email", floatLabelType: "Auto" })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Coming from"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California'], value: stateValue, change: function (e) { return _this.setState({ stateValue: e.value }); }, placeholder: "Coming from", floatLabelType: "Auto" })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Barcode Symbology"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ['PDF417', 'QR', 'DataMatrix'], value: barcodeSymbology, change: function (e) { return _this.setState({ barcodeSymbology: e.value }); }, placeholder: "Barcode Symbology", floatLabelType: "Auto" })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("div", { className: "inline" },
                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { checked: newsletter, change: function (e) { var _a; return _this.setState({ newsletter: (_a = e.checked) !== null && _a !== void 0 ? _a : false }); }, label: "Would you like to receive our Newsletter?" }))),
                React.createElement("div", { className: "btn-row" },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", style: { marginRight: 18 }, content: "View Template", disabled: busy, onClick: this.viewPdf }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", style: { marginRight: 18 }, content: "Fill Form", disabled: busy, onClick: function () { return _this.fillPdf('fill'); } }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "e-btn", content: "Fill And Flatten", disabled: busy, onClick: function () { return _this.fillPdf('flatten'); } }))),
            React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
                React.createElement("p", null, "This sample demonstrates filling an existing PDF form and adding an application barcode using the selected PDF417, QR, or DataMatrix symbology.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample fills form fields in an existing PDF document using the values entered on the page. A unique Application ID is generated for each filled document and encoded using the selected barcode symbology. The Application ID is always flattened, while the remaining form fields can remain editable or be flattened with the complete form."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Form field filling"),
                        " - Populate text boxes, checkboxes, radio buttons, and dropdown lists in an existing PDF document."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Barcode symbology selection"),
                        " - Generate PDF417, QR, or DataMatrix barcodes for the Application ID."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Application ID flattening"),
                        " - Always convert the generated Application ID into permanent PDF page content."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Form flattening"),
                        " - Optionally convert all form fields into static document content.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields" }, "Form Fields")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#filling-form-fields-in-an-existing-pdf-document" }, "Filling Form Fields")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#flattening-form-fields-in-a-pdf" }, "Flattening Forms"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
    };
    return FormFillingsClass;
}(React.Component));
exports.FormFillingsClass = FormFillingsClass;
