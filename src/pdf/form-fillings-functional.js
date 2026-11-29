"use strict";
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
        while (_) try {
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
exports.FormFillingsFunctional = void 0;
// Top-level: Functional React component demonstrating form filling and flattening using Syncfusion PDF library
// Imports: Syncfusion PDF primitives used to read, modify, and save PDF form fields
var React = require("react");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_calendars_1 = require("@syncfusion/ej2-react-calendars");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_2 = require("@syncfusion/ej2-react-buttons");
var TEMPLATE_URL = 'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf';
var FormFillingsFunctional = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    // --------------------
    // React state (form inputs and UI busy flags)
    // --------------------
    // State: user-entered form values
    var _a = React.useState('John Milton'), name = _a[0], setName = _a[1];
    var _b = React.useState('Male'), gender = _b[0], setGender = _b[1];
    var _c = React.useState(new Date('2012-12-05')), dobRaw = _c[0], setDobRaw = _c[1];
    var _d = React.useState('john.milton@example.com'), email = _d[0], setEmail = _d[1];
    var _e = React.useState('Alabama'), stateValue = _e[0], setStateValue = _e[1];
    var _f = React.useState(false), newsletter = _f[0], setNewsletter = _f[1];
    // UI busy flags to prevent concurrent operations
    var _g = React.useState(false), viewBusy = _g[0], setViewBusy = _g[1];
    var _h = React.useState(false), fillBusy = _h[0], setFillBusy = _h[1];
    // --------------------
    // Helpers: network fetch and client-side download helpers
    // --------------------
    var fetchAsUint8Array = function (url) { return __awaiter(void 0, void 0, void 0, function () {
        var res, buf;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, fetch(url, { cache: 'no-cache' })];
                case 1:
                    res = _a.sent();
                    if (!res.ok) {
                        throw new Error("Failed to fetch ".concat(url));
                    }
                    return [4 /*yield*/, res.arrayBuffer()];
                case 2:
                    buf = _a.sent();
                    return [2 /*return*/, new Uint8Array(buf)];
            }
        });
    }); };
    var downloadBlob = function (blob, fileName) {
        // Trigger a client-side download and cleanup the object URL
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    // --------------------
    // getFormValues: prepare form values (including date formatting) for filling
    // --------------------
    var getFormValues = function () {
        // Convert Date to MM/DD/YYYY expected by the PDF field
        var dob = '';
        if (dobRaw) {
            var yyyy = dobRaw.getFullYear();
            var mm = String(dobRaw.getMonth() + 1).padStart(2, '0');
            var dd = String(dobRaw.getDate()).padStart(2, '0');
            dob = "".concat(mm, "/").concat(dd, "/").concat(yyyy);
        }
        return {
            name: name,
            gender: gender,
            dob: dob,
            email: email,
            state: stateValue,
            newsletter: newsletter
        };
    };
    // --------------------
    // findByName: utility to locate a field in PdfForm by name
    // --------------------
    var findByName = function (form, fieldName) {
        for (var i = 0; i < form.count; i++) {
            var field = form.fieldAt(i);
            if (field && field.name === fieldName) {
                return field;
            }
        }
        return undefined;
    };
    // --------------------
    // View template PDF: download the original PDF for inspection
    // --------------------
    var viewPdf = function () { return __awaiter(void 0, void 0, void 0, function () {
        var pdfBytes, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (viewBusy)
                        return [2 /*return*/];
                    setViewBusy(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, fetchAsUint8Array(TEMPLATE_URL)];
                case 2:
                    pdfBytes = _a.sent();
                    downloadBlob(new Blob([pdfBytes.buffer], { type: 'application/pdf' }), 'FormFillings.pdf');
                    return [3 /*break*/, 5];
                case 3:
                    err_1 = _a.sent();
                    console.error(err_1);
                    alert('Failed to load the PDF.');
                    return [3 /*break*/, 5];
                case 4:
                    setViewBusy(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    // --------------------
    // Fill / Flatten PDF: populate form fields and optionally flatten the PDF
    // --------------------
    var fillPdf = function (mode) { return __awaiter(void 0, void 0, void 0, function () {
        var pdfBytes, values, pdf, form, nameField, genderField, dobField, emailField, stateField, i, item, newsField, err_2;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (fillBusy)
                        return [2 /*return*/];
                    setFillBusy(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, fetchAsUint8Array(TEMPLATE_URL)];
                case 2:
                    pdfBytes = _a.sent();
                    values = getFormValues();
                    pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
                    form = pdf.form;
                    nameField = findByName(form, 'name');
                    if (nameField) {
                        nameField.text = values.name;
                        nameField.setAppearance(true);
                    }
                    genderField = findByName(form, 'gender');
                    if (genderField) {
                        switch (values.gender) {
                            case 'Male':
                                genderField.selectedIndex = 0;
                                break;
                            case 'Other':
                                genderField.selectedIndex = 1;
                                break;
                            case 'Female':
                                genderField.selectedIndex = 2;
                                break;
                        }
                        genderField.setAppearance(true);
                    }
                    dobField = findByName(form, 'dob');
                    if (dobField) {
                        dobField.text = values.dob;
                        dobField.setAppearance(true);
                    }
                    emailField = findByName(form, 'email');
                    if (emailField) {
                        emailField.text = values.email;
                        emailField.setAppearance(true);
                    }
                    stateField = findByName(form, 'state');
                    if (stateField) {
                        for (i = 0; i < stateField.itemsCount; i++) {
                            item = stateField._options[i];
                            if (item === values.state) {
                                stateField.selectedIndex = i;
                                break;
                            }
                        }
                        stateField.setAppearance(true);
                    }
                    newsField = findByName(form, 'newsletter');
                    if (newsField) {
                        newsField.checked = values.newsletter;
                        newsField.setAppearance(true);
                    }
                    if (mode === 'flatten') {
                        pdf.flatten = true;
                    }
                    pdf.save(mode === 'flatten' ? 'FormFillFlatten.pdf' : 'FormFillings.pdf');
                    pdf.destroy();
                    return [3 /*break*/, 5];
                case 3:
                    err_2 = _a.sent();
                    console.error(err_2);
                    alert('Failed to fill the PDF.');
                    return [3 /*break*/, 5];
                case 4:
                    setFillBusy(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    // Render: form controls, buttons and instructional text
    return (React.createElement(React.Fragment, null,
        React.createElement("style", null, "\n                body {\n                    font - family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;\n                background: var(--bg);\n                color: var(--text);\n                margin: 0;\n                }\n\n                .control-section {\n                    padding: 0%;\n                    }\n\n                .card {\n                margin-top: 20px;\n                max-width: 100%;\n                }\n\n                .form-group {\n                    margin - bottom: 12px;\n                    }\n\n                label {\n                    display: block;\n                font-weight: 600;\n                margin-bottom: 6px;\n                }\n\n                input[type=\"text\"],\n                input[type=\"email\"],\n                input[type=\"date\"],\n                select {\n                    width: 100%;\n                padding: 8px 10px;\n                border: 1px solid #d6d6d6;\n                border-radius: 4px;\n                font-size: 14px;\n                box-sizing: border-box;\n                background-color: transparent;\n                }\n\n                input[type=\"checkbox\"] {\n                    margin-bottom: 14px;\n                }\n\n                .inline {\n                    display: flex;\n                align-items: center;\n                gap: 8px;\n                margin-top: 6px;\n                }\n\n                .btn-row {\n                    display: flex;\n                gap: 12px;\n                margin-top: 14px;\n                flex-wrap: wrap;\n                }\n\n                .e-btn {\n                    padding: 8px 16px;\n                font-weight: 600;\n                border-radius: 4px;\n                border-width: 1px;\n                }\n\n                .btn {\n                    margin-bottom: 15px;\n                }\n            "),
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "card" },
                React.createElement("p", { className: "description" }, "Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Name"),
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { type: "text", value: name, onChange: function (e) { return setName(e.target.value); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Gender"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ['Male', 'Female', 'Other'], value: gender, onChange: function (e) { return setGender(e.target.value); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Date of Birth"),
                    React.createElement(ej2_react_calendars_1.DatePickerComponent, { format: "yyyy-MM-dd", value: dobRaw, onChange: function (e) { return setDobRaw(e.value); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Email ID"),
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { type: "email", value: email, onChange: function (e) { return setEmail(e.target.value); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Coming from"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California'], value: stateValue, onChange: function (e) { return setStateValue(e.target.value); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("div", { className: "inline" },
                        React.createElement(ej2_react_buttons_2.CheckBoxComponent, { checked: newsletter, onChange: function (e) { return setNewsletter(e.target.checked); } }),
                        React.createElement("label", null, "Would you like to receive our Newsletter?"))),
                React.createElement("div", { className: "btn-row" },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "btn e-btn", content: "View Template", disabled: viewBusy, onClick: viewPdf }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "btn e-btn", content: "Fill Form", disabled: fillBusy, onClick: function () { return fillPdf('fill'); } }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "btn e-btn", content: "Fill And Flatten", disabled: fillBusy, onClick: function () { return fillPdf('flatten'); } }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null,
                    "This sample demonstrates how to fill and flatten the form fields to personalize your PDF document.It is also possible to create, edit, and delete the form fields using the ",
                    React.createElement("a", { href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library", target: "_blank", rel: "noopener", style: { textDecoration: "none" } }, "JavaScript PDF Library"),
                    ".")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the comprehensive form field filling and management features of the Syncfusion JavaScript PDF Library. It showcases how to fill form fields programmatically with data, flatten filled forms into documents, and manage form field properties. The sample demonstrates support for various form field types including text boxes, checkboxes, radio buttons, and dropdown lists for complete form automation and document personalization."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Key Features")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("strong", null, "Form field filling"),
                        " - Programmatically populate PDF form fields with data and values."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Multiple field types"),
                        " - Support for text fields, checkboxes, radio buttons, dropdown lists, signature fields, and more."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Form flattening"),
                        " - Convert filled form fields into static content for final document distribution."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Field value retrieval"),
                        " - Extract current values from form fields for data processing and storage."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Field property management"),
                        " - Modify field properties including appearance, validation rules, and default values."),
                    React.createElement("li", null,
                        React.createElement("strong", null, "Dynamic form creation"),
                        " - Create and add new form fields to PDF documents programmatically.")),
                React.createElement("p", null,
                    React.createElement("strong", null, "Documentation Links")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields" }, "Form Fields")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#filling-form-fields-in-an-existing-pdf-document" }, "Filling Form Fields")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#flattening-form-fields-in-a-pdf" }, "Flattening Forms")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#marking-form-fields-as-read-only" }, "Read-Only Form Fields"))),
                React.createElement("p", null,
                    React.createElement("strong", null, "More Resources")),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                    React.createElement("li", null,
                        React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview")))))));
};
exports.FormFillingsFunctional = FormFillingsFunctional;
exports.default = exports.FormFillingsFunctional;
