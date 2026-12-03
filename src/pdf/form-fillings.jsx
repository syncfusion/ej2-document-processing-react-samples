import * as React from 'react';
import { PdfBarcodeField, PdfBarcodeSymbology, PdfBarcodeValueFormat, PdfBrush, PdfDocument, PdfFontFamily, PdfFontStyle, PdfQRErrorCorrectionLevel, PdfStandardFont, PdfTextBoxField } from '@syncfusion/ej2-pdf';
import { ButtonComponent, CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
// Remote template PDF that contains the form fields to fill.
const TEMPLATE_URL = 'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf';
// State options defined by the template's combo box field.
const stateOptions = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
export class FormFillingsClass extends React.Component {
    constructor(props) {
        super(props);
        // Downloads the template PDF, fills its form fields and adds both barcodes.
        this.fillPdf = async (mode) => {
            if (this.state.busy) {
                return;
            }
            this.setState({ busy: true });
            const pdfBytes = await this.fetchAsUint8Array(TEMPLATE_URL);
            const values = this.getFormValues();
            const applicationId = this.createApplicationId();
            const pdfDocument = new PdfDocument(pdfBytes);
            const form = pdfDocument.form;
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
        };
        // Writes the input values into the template form fields by name.
        this.fillTemplateFields = (form, values) => {
            const nameField = this.findByName(form, 'name');
            if (nameField) {
                nameField.text = values.name;
                nameField.setAppearance(true);
            }
            const genderField = this.findByName(form, 'gender');
            if (genderField) {
                if (values.gender === 'Male')
                    genderField.selectedIndex = 0;
                else if (values.gender === 'Other')
                    genderField.selectedIndex = 1;
                else
                    genderField.selectedIndex = 2;
                genderField.setAppearance(true);
            }
            const dobField = this.findByName(form, 'dob');
            if (dobField) {
                dobField.text = values.dob;
                dobField.setAppearance(true);
            }
            const emailField = this.findByName(form, 'email');
            if (emailField) {
                emailField.text = values.email;
                emailField.setAppearance(true);
            }
            const stateField = this.findByName(form, 'state');
            if (stateField) {
                this.selectComboBoxValue(stateField, values.state);
                stateField.setAppearance(true);
            }
            const newsletterField = this.findByName(form, 'newsletter');
            if (newsletterField) {
                newsletterField.checked = values.newsletter;
                newsletterField.setAppearance(true);
            }
        };
        // Adds the application ID text field and its independent square barcode.
        this.addApplicationTrackingSection = (pdfDocument, form, applicationId, symbologyName) => {
            const page = pdfDocument.getPage(0);
            const graphics = page.graphics;
            const labelX = 425;
            const valueX = 500;
            const applicationIdY = 268;
            const barcodeY = 295;
            const labelFont = new PdfStandardFont(PdfFontFamily.helvetica, 9, PdfFontStyle.bold);
            const valueFont = new PdfStandardFont(PdfFontFamily.helvetica, 9, PdfFontStyle.bold);
            const textBrush = new PdfBrush({ r: 0, g: 0, b: 0 });
            graphics.drawString('Application ID :', labelFont, { x: labelX, y: applicationIdY, width: 80, height: 20 }, textBrush);
            // The application ID field is always flattened into page content.
            const applicationIdField = new PdfTextBoxField(page, 'ApplicationId', {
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
            const barcodeSettings = this.getBarcodeSettings(symbologyName, 440, 280);
            const barcodeField = new PdfBarcodeField(page, 'ApplicationBarcode', barcodeSettings.bounds, {
                fields: ['ApplicationId'],
                valueFormat: PdfBarcodeValueFormat.TabDelimited,
                barcodeOptions: barcodeSettings.options
            });
            barcodeField.setAppearance(true);
            form.add(barcodeField);
        };
        // Adds a second barcode containing all current form values.
        this.addFormDataBarcode = (pdfDocument, form, values) => {
            const page = pdfDocument.getPage(0);
            const graphics = page.graphics;
            const contentFont = new PdfStandardFont(PdfFontFamily.helvetica, 10);
            const brush = new PdfBrush({ r: 0, g: 0, b: 0 });
            const barcodeX = 225;
            const barcodeY = 670;
            const barcodeSize = 70;
            // Display the explanation beside the barcode as shown in the reference layout.
            graphics.drawString('Form data is encoded in this', contentFont, { x: 48, y: 676, width: 135, height: 12 }, brush);
            graphics.drawString('barcode. Scan to access', contentFont, { x: 48, y: 688, width: 135, height: 12 }, brush);
            graphics.drawString('the details.', contentFont, { x: 48, y: 700, width: 135, height: 12 }, brush);
            // QR, PDF417 and Data Matrix barcodes encode the values from the existing form fields.
            const barcodeSettings = this.getFormDataBarcodeSettings(values.barcodeSymbology, barcodeX, barcodeY);
            const formDataBarcode = new PdfBarcodeField(page, 'FormDataBarcode', barcodeSettings.bounds, {
                fields: ['name', 'gender', 'dob', 'email', 'state', 'newsletter'],
                valueFormat: PdfBarcodeValueFormat.TabDelimited,
                barcodeOptions: barcodeSettings.options
            });
            formDataBarcode.setAppearance(true);
            formDataBarcode.flatten = true;
            form.add(formDataBarcode);
        };
        // Returns square Application ID barcode bounds and options for the selected symbology.
        this.getBarcodeSettings = (symbologyName, x, y) => {
            if (symbologyName === 'PDF417') {
                return {
                    bounds: { x: x - 22, y: y + 10, width: 120, height: 45 },
                    options: { symbology: PdfBarcodeSymbology.PDF417, xDimention: 2 },
                };
            }
            if (symbologyName === 'DataMatrix') {
                return {
                    bounds: { x: x, y: y + 5, width: 80, height: 80 },
                    options: { symbology: PdfBarcodeSymbology.DataMatrix, xDimention: 4 },
                };
            }
            return {
                bounds: { x: x, y: y, width: 90, height: 90 },
                options: {
                    symbology: PdfBarcodeSymbology.QR,
                    xDimention: 4,
                    errorCorrectionLevel: PdfQRErrorCorrectionLevel.Medium,
                },
            };
        };
        // Returns the bounds and options for the form-data barcode.
        this.getFormDataBarcodeSettings = (symbologyName, x, y) => {
            if (symbologyName === 'PDF417') {
                return {
                    bounds: { x: x, y: y, width: 150, height: 65 },
                    options: {
                        symbology: PdfBarcodeSymbology.PDF417,
                        xDimention: 1,
                        includeFieldNames: true,
                    },
                };
            }
            if (symbologyName === 'DataMatrix') {
                return {
                    bounds: { x: x - 5, y: 670, width: 80, height: 80 },
                    options: {
                        symbology: PdfBarcodeSymbology.DataMatrix,
                        xDimention: 4,
                        includeFieldNames: true,
                    },
                };
            }
            return {
                bounds: { x: x - 15, y: y - 2, width: 80, height: 80 },
                options: {
                    symbology: PdfBarcodeSymbology.QR,
                    xDimention: 2,
                    errorCorrectionLevel: PdfQRErrorCorrectionLevel.Medium,
                    includeFieldNames: true,
                },
            };
        };
        // Selects the combo box item matching the given value.
        this.selectComboBoxValue = (field, value) => {
            const index = stateOptions.indexOf(value);
            if (index >= 0 && index < field.itemsCount) {
                field.selectedIndex = index;
            }
        };
        // Downloads the unfilled template PDF for viewing.
        this.viewPdf = async () => {
            if (this.state.busy) {
                return;
            }
            this.setState({ busy: true });
            const pdfBytes = await this.fetchAsUint8Array(TEMPLATE_URL);
            this.downloadBlob(new Blob([pdfBytes.buffer], { type: 'application/pdf' }), 'FormFillings.pdf');
            this.setState({ busy: false });
        };
        // Reads the current values of all input controls.
        this.getFormValues = () => {
            const { name, gender, dobValue, email, stateValue, barcodeSymbology, newsletter } = this.state;
            let dob = '';
            if (dobValue) {
                dob = this.pad(dobValue.getMonth() + 1) + '/' + this.pad(dobValue.getDate()) + '/' + dobValue.getFullYear();
            }
            return {
                name,
                gender: gender || 'Male',
                dob,
                email,
                state: stateValue || '',
                newsletter,
                barcodeSymbology: barcodeSymbology || 'QR'
            };
        };
        // Creates a random six-digit application ID.
        this.createApplicationId = () => {
            return Math.floor(100000 + Math.random() * 900000).toString();
        };
        // Pads single-digit numbers with a leading zero.
        this.pad = (value) => {
            return value < 10 ? '0' + value : String(value);
        };
        // Finds a form field by its name.
        this.findByName = (form, name) => {
            for (let index = 0; index < form.count; index++) {
                const field = form.fieldAt(index);
                if (field && field.name === name) {
                    return field;
                }
            }
            return undefined;
        };
        // Triggers a browser download for the given blob.
        this.downloadBlob = (blob, fileName) => {
            const objectUrl = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = objectUrl;
            anchor.download = fileName;
            document.body.appendChild(anchor);
            anchor.click();
            document.body.removeChild(anchor);
            URL.revokeObjectURL(objectUrl);
        };
        // Fetches a URL and returns its content as raw bytes.
        this.fetchAsUint8Array = async (url) => {
            const response = await fetch(url, { cache: 'no-cache' });
            if (!response.ok) {
                throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
            }
            return new Uint8Array(await response.arrayBuffer());
        };
        // Initial form state (default values shown in UI).
        this.state = {
            name: 'John Milton',
            gender: 'Male',
            dobValue: new Date(2012, 11, 5),
            email: 'john.milton@example.com',
            stateValue: 'Alabama',
            barcodeSymbology: 'QR',
            newsletter: false,
            busy: false
        };
    }
    // Render: form controls, action buttons and description text.
    render() {
        const { name, gender, dobValue, email, stateValue, barcodeSymbology, newsletter, busy } = this.state;
        return (<div className="control-section">
                <div className="card">
                    <p className="description">
                        Please note that Adobe Reader or its equivalent is required to view the resultant document.
                    </p>
                    <div className="form-group">
                        <label>Name</label>
                        <TextBoxComponent type="text" value={name} onChange={e => this.setState({ name: e.target.value })} placeholder="Enter your name" floatLabelType="Auto"/>
                    </div>
                    <div className="form-group">
                        <label>Gender</label>
                        <DropDownListComponent dataSource={['Male', 'Female', 'Other']} value={gender} change={(e) => this.setState({ gender: e.value })} placeholder="Gender" floatLabelType="Auto"/>
                    </div>
                    <div className="form-group">
                        <label>Date of Birth</label>
                        <DatePickerComponent format="yyyy-MM-dd" value={dobValue} change={(e) => this.setState({ dobValue: e.value })} placeholder="Date of Birth" floatLabelType="Auto"/>
                    </div>
                    <div className="form-group">
                        <label>Email ID</label>
                        <TextBoxComponent type="email" value={email} onChange={e => this.setState({ email: e.target.value })} placeholder="Enter your email" floatLabelType="Auto"/>
                    </div>
                    <div className="form-group">
                        <label>Coming from</label>
                        <DropDownListComponent dataSource={['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California']} value={stateValue} change={(e) => this.setState({ stateValue: e.value })} placeholder="Coming from" floatLabelType="Auto"/>
                    </div>
                    <div className="form-group">
                        <label>Barcode Symbology</label>
                        <DropDownListComponent dataSource={['PDF417', 'QR', 'DataMatrix']} value={barcodeSymbology} change={(e) => this.setState({ barcodeSymbology: e.value })} placeholder="Barcode Symbology" floatLabelType="Auto"/>
                    </div>
                    <div className="form-group">
                        <div className="inline">
                            <CheckBoxComponent checked={newsletter} change={(e) => this.setState({ newsletter: e.checked ?? false })} label="Would you like to receive our Newsletter?"/>
                        </div>
                    </div>
                    <div className="btn-row">
                        <ButtonComponent cssClass="e-btn" style={{ marginRight: 18 }} content="View Template" disabled={busy} onClick={this.viewPdf}/>
                        <ButtonComponent cssClass="e-btn" style={{ marginRight: 18 }} content="Fill Form" disabled={busy} onClick={() => this.fillPdf('fill')}/>
                        <ButtonComponent cssClass="e-btn" content="Fill And Flatten" disabled={busy} onClick={() => this.fillPdf('flatten')}/>
                    </div>
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>
                        This sample demonstrates filling an existing PDF form and adding an application barcode using the selected
                        PDF417, QR, or DataMatrix symbology.
                    </p>
                </div>
                <div id="description">
                    <p>
                        This sample fills form fields in an existing PDF document using the values entered on the page. A unique
                        Application ID is generated for each filled document and encoded using the selected barcode symbology. The
                        Application ID is always flattened, while the remaining form fields can remain editable or be flattened with the
                        complete form.
                    </p>
                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Form field filling</strong> - Populate text boxes, checkboxes, radio buttons, and dropdown lists in
                            an existing PDF document.</li>
                        <li><strong>Barcode symbology selection</strong> - Generate PDF417, QR, or DataMatrix barcodes for the
                            Application ID.</li>
                        <li><strong>Application ID flattening</strong> - Always convert the generated Application ID into permanent PDF
                            page content.</li>
                        <li><strong>Form flattening</strong> - Optionally convert all form fields into static document content.</li>
                    </ul>
                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields">Form
                            Fields</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#filling-form-fields-in-an-existing-pdf-document">Filling
                            Form Fields</a></li>
                        <li><a target="_blank" href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#flattening-form-fields-in-a-pdf">Flattening
                            Forms</a></li>
                    </ul>
                    <p><strong>More Resources</strong></p>
                    <ul>
                        <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                            PDF Library API Reference</a></li>
                        <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                            Library Overview</a></li>
                    </ul>
                </div>
            </div>);
    }
}
