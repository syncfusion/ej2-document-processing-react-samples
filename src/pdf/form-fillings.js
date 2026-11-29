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
exports.FormFillingsClass = void 0;
// Class component demonstrating filling and flattening PDF form fields using Syncfusion PDF library
var React = require("react");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_react_inputs_1 = require("@syncfusion/ej2-react-inputs");
var ej2_react_calendars_1 = require("@syncfusion/ej2-react-calendars");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_2 = require("@syncfusion/ej2-react-buttons");
var FormFillingsClass = /** @class */ (function (_super) {
    __extends(FormFillingsClass, _super);
    function FormFillingsClass(props) {
        var _this = _super.call(this, props) || this;
        // Initial form state (default values shown in UI)
        _this.state = {
            name: 'John Milton',
            gender: 'Male',
            dobRaw: new Date('2012-12-05'),
            email: 'john.milton@example.com',
            stateValue: 'Alabama',
            newsletter: false,
            viewBusy: false,
            fillBusy: false
        };
        return _this;
    }
    // Helper: fetch remote PDF bytes as Uint8Array (no-cache)
    FormFillingsClass.prototype.fetchAsUint8Array = function (url) {
        return __awaiter(this, void 0, void 0, function () {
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
        });
    };
    // Helper: trigger a client-side download and revoke object URL
    FormFillingsClass.prototype.downloadBlob = function (blob, fileName) {
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };
    // Prepare values for filling the PDF form (formats date to MM/DD/YYYY)
    FormFillingsClass.prototype.getFormValues = function () {
        var _a = this.state, name = _a.name, gender = _a.gender, dobRaw = _a.dobRaw, email = _a.email, stateValue = _a.stateValue, newsletter = _a.newsletter;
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
    // Utility: locate a field in PdfForm by its name
    FormFillingsClass.prototype.findByName = function (form, name) {
        for (var i = 0; i < form.count; i++) {
            var field = form.fieldAt(i);
            if (field && field.name === name) {
                return field;
            }
        }
        return undefined;
    };
    // Action: download the original template PDF for inspection
    FormFillingsClass.prototype.viewPdf = function () {
        return __awaiter(this, void 0, void 0, function () {
            var pdfBytes, e_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.state.viewBusy)
                            return [2 /*return*/];
                        this.setState({ viewBusy: true });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, this.fetchAsUint8Array('https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf')];
                    case 2:
                        pdfBytes = _a.sent();
                        this.downloadBlob(new Blob([pdfBytes.buffer], { type: 'application/pdf' }), 'FormFillings.pdf');
                        return [3 /*break*/, 5];
                    case 3:
                        e_1 = _a.sent();
                        console.error(e_1);
                        alert('Failed to load the PDF.');
                        return [3 /*break*/, 5];
                    case 4:
                        this.setState({ viewBusy: false });
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    // Action: populate form fields and optionally flatten the PDF
    FormFillingsClass.prototype.fillPdf = function (mode) {
        return __awaiter(this, void 0, void 0, function () {
            var pdfBytes, values, pdf, form, nameField, genderField, dobField, emailField, stateField, i, item, newsField, e_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.state.fillBusy)
                            return [2 /*return*/];
                        this.setState({ fillBusy: true });
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, 4, 5]);
                        return [4 /*yield*/, this.fetchAsUint8Array('https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf')];
                    case 2:
                        pdfBytes = _a.sent();
                        values = this.getFormValues();
                        pdf = new ej2_pdf_1.PdfDocument(pdfBytes);
                        form = pdf.form;
                        nameField = this.findByName(form, 'name');
                        if (nameField) {
                            nameField.text = values.name;
                            nameField.setAppearance(true);
                        }
                        genderField = this.findByName(form, 'gender');
                        if (genderField) {
                            if (values.gender === 'Male')
                                genderField.selectedIndex = 0;
                            else if (values.gender === 'Other')
                                genderField.selectedIndex = 1;
                            else
                                genderField.selectedIndex = 2;
                            genderField.setAppearance(true);
                        }
                        dobField = this.findByName(form, 'dob');
                        if (dobField) {
                            dobField.text = values.dob;
                            dobField.setAppearance(true);
                        }
                        emailField = this.findByName(form, 'email');
                        if (emailField) {
                            emailField.text = values.email;
                            emailField.setAppearance(true);
                        }
                        stateField = this.findByName(form, 'state');
                        if (stateField) {
                            for (i = 0; i < stateField.itemsCount; i++) {
                                item = stateField._options[i];
                                if (item.text === values.state) {
                                    stateField.selectedIndex = i;
                                    break;
                                }
                            }
                            stateField.setAppearance(true);
                        }
                        newsField = this.findByName(form, 'newsletter');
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
                        e_2 = _a.sent();
                        console.error(e_2);
                        alert('Failed to fill the PDF.');
                        return [3 /*break*/, 5];
                    case 4:
                        this.setState({ fillBusy: false });
                        return [7 /*endfinally*/];
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    // Render: form inputs bound to component state and action buttons
    FormFillingsClass.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", null,
            React.createElement("style", null, "\n                body {\n                    font - family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;\n                background: var(--bg);\n                color: var(--text);\n                margin: 0;\n                }\n\n                .control-section {\n                    padding: 0%;\n                    }\n\n                .card {\n                margin-top: 20px;\n                max-width: 100%;\n                }\n\n                .form-group {\n                    margin - bottom: 12px;\n                    }\n\n                label {\n                    display: block;\n                font-weight: 600;\n                margin-bottom: 6px;\n                }\n\n                input[type=\"text\"],\n                input[type=\"email\"],\n                input[type=\"date\"],\n                select {\n                    width: 100%;\n                padding: 8px 10px;\n                border: 1px solid #d6d6d6;\n                border-radius: 4px;\n                font-size: 14px;\n                box-sizing: border-box;\n                background-color: transparent;\n                }\n\n                input[type=\"checkbox\"] {\n                    margin-bottom: 14px;\n                }\n\n                .inline {\n                    display: flex;\n                align-items: center;\n                gap: 8px;\n                margin-top: 6px;\n                }\n\n                .btn-row {\n                    display: flex;\n                gap: 12px;\n                margin-top: 14px;\n                flex-wrap: wrap;\n                }\n\n                .e-btn {\n                    padding: 8px 16px;\n                font-weight: 600;\n                border-radius: 4px;\n                border-width: 1px;\n                }\n\n                .btn {\n                    margin-bottom: 15px;\n                }\n            "),
            React.createElement("div", { className: "control-section" },
                React.createElement("p", { className: "description" }, "Please note that Adobe Reader or its equivalent is required to view the resultant document."),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Name"),
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { value: this.state.name, onChange: function (e) { return _this.setState({ name: e.target ? e.target.value : e.value }); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Gender"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ["Male", "Female", "Other"], value: this.state.gender, change: function (e) { return _this.setState({ gender: e.value }); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Date of Birth"),
                    React.createElement(ej2_react_calendars_1.DatePickerComponent, { format: "yyyy-MM-dd", value: this.state.dobRaw, change: function (e) { return _this.setState({ dobRaw: e.value }); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Email"),
                    React.createElement(ej2_react_inputs_1.TextBoxComponent, { value: this.state.email, onChange: function (e) { return _this.setState({ email: e.target ? e.target.value : e.value }); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("label", null, "Coming from"),
                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { dataSource: ["Alabama", "Alaska", "Arizona", "Arkansas", "California"], value: this.state.stateValue, change: function (e) { return _this.setState({ stateValue: e.value }); } })),
                React.createElement("div", { className: "form-group" },
                    React.createElement("div", { className: "inline" },
                        React.createElement(ej2_react_buttons_2.CheckBoxComponent, { checked: this.state.newsletter, change: function (e) { var _a, _b; return _this.setState({ newsletter: (_b = (_a = e.checked) !== null && _a !== void 0 ? _a : (e.target && e.target.checked)) !== null && _b !== void 0 ? _b : false }); } }),
                        React.createElement("label", null, "Would you like to receive our Newsletter?"))),
                React.createElement("div", { className: "btn-row" },
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "btn e-btn", content: "View Template", onClick: function () { return _this.viewPdf(); } }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "btn e-btn", content: "Fill Form", onClick: function () { return _this.fillPdf('fill'); } }),
                    React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: "btn e-btn", content: "Fill And Flatten", onClick: function () { return _this.fillPdf('flatten'); } })),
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
    return FormFillingsClass;
}(React.Component));
exports.FormFillingsClass = FormFillingsClass;
