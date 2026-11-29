// Class component demonstrating filling and flattening PDF form fields using Syncfusion PDF library
import * as React from 'react';
import {
    PdfDocument,
    PdfForm,
    PdfTextBoxField,
    PdfCheckBoxField,
    PdfListFieldItem,
    PdfComboBoxField,
    PdfRadioButtonListField
} from '@syncfusion/ej2-pdf';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';

// Interface: local component state shape for form inputs and busy flags
interface FormState {
    name: string;
    gender: 'Male' | 'Female' | 'Other';
    dobRaw?: Date | undefined;
    email: string;
    stateValue: string;
    newsletter: boolean;
    viewBusy: boolean;
    fillBusy: boolean;
}
export class FormFillingsClass extends React.Component<{}, FormState> {
    constructor(props: {}) {
        super(props);
        // Initial form state (default values shown in UI)
        this.state = {
            name: 'John Milton',
            gender: 'Male',
            dobRaw: new Date('2012-12-05'),
            email: 'john.milton@example.com',
            stateValue: 'Alabama',
            newsletter: false,
            viewBusy: false,
            fillBusy: false
        };
    }
    // Helper: fetch remote PDF bytes as Uint8Array (no-cache)
    private async fetchAsUint8Array(url: string): Promise<Uint8Array> {
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) {
            throw new Error(`Failed to fetch ${url}`);
        }
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    }
    // Helper: trigger a client-side download and revoke object URL
    private downloadBlob(blob: Blob, fileName: string): void {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    // Prepare values for filling the PDF form (formats date to MM/DD/YYYY)
    private getFormValues() {
        const { name, gender, dobRaw, email, stateValue, newsletter } = this.state as any;
        let dob = '';
        if (dobRaw) {
            const yyyy = (dobRaw as Date).getFullYear();
            const mm = String((dobRaw as Date).getMonth() + 1).padStart(2, '0');
            const dd = String((dobRaw as Date).getDate()).padStart(2, '0');
            dob = `${mm}/${dd}/${yyyy}`;
        }
        return {
            name,
            gender,
            dob,
            email,
            state: stateValue,
            newsletter
        };
    }
    // Utility: locate a field in PdfForm by its name
    private findByName(form: PdfForm, name: string) {
        for (let i = 0; i < form.count; i++) {
            const field = form.fieldAt(i);
            if (field && field.name === name) {
                return field;
            }
        }
        return undefined;
    }
    // Action: download the original template PDF for inspection
    private async viewPdf(): Promise<void> {
        if (this.state.viewBusy) return;
        this.setState({ viewBusy: true });
        try {
            const pdfBytes = await this.fetchAsUint8Array(
                'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf'
            );
            this.downloadBlob(
                new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' }),
                'FormFillings.pdf'
            );
        } catch (e) {
            console.error(e);
            alert('Failed to load the PDF.');
        } finally {
            this.setState({ viewBusy: false });
        }
    }
    // Action: populate form fields and optionally flatten the PDF
    private async fillPdf(mode: 'fill' | 'flatten'): Promise<void> {
        if (this.state.fillBusy) return;
        this.setState({ fillBusy: true });
        try {
            const pdfBytes = await this.fetchAsUint8Array(
                'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf'
            );
            const values = this.getFormValues();
            const pdf = new PdfDocument(pdfBytes);
            const form = pdf.form;
            const nameField = this.findByName(form, 'name') as PdfTextBoxField;
            if (nameField) {
                nameField.text = values.name;
                nameField.setAppearance(true);
            }
            const genderField = this.findByName(form, 'gender') as PdfRadioButtonListField;
            if (genderField) {
                if (values.gender === 'Male') genderField.selectedIndex = 0;
                else if (values.gender === 'Other') genderField.selectedIndex = 1;
                else genderField.selectedIndex = 2;
                genderField.setAppearance(true);
            }
            const dobField = this.findByName(form, 'dob') as PdfTextBoxField;
            if (dobField) {
                dobField.text = values.dob;
                dobField.setAppearance(true);
            }
            const emailField = this.findByName(form, 'email') as PdfTextBoxField;
            if (emailField) {
                emailField.text = values.email;
                emailField.setAppearance(true);
            }
            const stateField = this.findByName(form, 'state') as PdfComboBoxField;
            if (stateField) {
                for (let i = 0; i < stateField.itemsCount; i++) {
                    const item = stateField._options[i] as any;
                    if (item.text === values.state) {
                        stateField.selectedIndex = i;
                        break;
                    }
                }
                stateField.setAppearance(true);
            }
            const newsField = this.findByName(form, 'newsletter') as PdfCheckBoxField;
            if (newsField) {
                newsField.checked = values.newsletter;
                newsField.setAppearance(true);
            }
            if (mode === 'flatten') {
                pdf.flatten = true;
            }
            pdf.save(mode === 'flatten' ? 'FormFillFlatten.pdf' : 'FormFillings.pdf');
            pdf.destroy();
        } catch (e) {
            console.error(e);
            alert('Failed to fill the PDF.');
        } finally {
            this.setState({ fillBusy: false });
        }
    }
    // Render: form inputs bound to component state and action buttons
    render() {
        return (
            <div>
                <style>{`
                body {
                    font - family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
                background: var(--bg);
                color: var(--text);
                margin: 0;
                }

                .control-section {
                    padding: 0%;
                    }

                .card {
                margin-top: 20px;
                max-width: 100%;
                }

                .form-group {
                    margin - bottom: 12px;
                    }

                label {
                    display: block;
                font-weight: 600;
                margin-bottom: 6px;
                }

                input[type="text"],
                input[type="email"],
                input[type="date"],
                select {
                    width: 100%;
                padding: 8px 10px;
                border: 1px solid #d6d6d6;
                border-radius: 4px;
                font-size: 14px;
                box-sizing: border-box;
                background-color: transparent;
                }

                input[type="checkbox"] {
                    margin-bottom: 14px;
                }

                .inline {
                    display: flex;
                align-items: center;
                gap: 8px;
                margin-top: 6px;
                }

                .btn-row {
                    display: flex;
                gap: 12px;
                margin-top: 14px;
                flex-wrap: wrap;
                }

                .e-btn {
                    padding: 8px 16px;
                font-weight: 600;
                border-radius: 4px;
                border-width: 1px;
                }

                .btn {
                    margin-bottom: 15px;
                }
            `}</style>
                <div className="control-section">
                    {/* Description: explains sample purpose */}
                    <p className="description">
                        Please note that Adobe Reader or its equivalent is required to view the resultant document.
                    </p>
                    {/* Form controls: Name, Gender, DOB, Email, State, Newsletter */}
                    <div className="form-group">
                        <label>Name</label>
                        <TextBoxComponent
                            value={this.state.name}
                            onChange={(e: any) => this.setState({ name: e.target ? e.target.value : e.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Gender</label>
                        <DropDownListComponent
                            dataSource={["Male", "Female", "Other"]}
                            value={this.state.gender}
                            change={(e: any) => this.setState({ gender: e.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Date of Birth</label>
                        <DatePickerComponent
                            format="yyyy-MM-dd"
                            value={this.state.dobRaw as any}
                            change={(e: any) => this.setState({ dobRaw: e.value as Date | undefined })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <TextBoxComponent
                            value={this.state.email}
                            onChange={(e: any) => this.setState({ email: e.target ? e.target.value : e.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Coming from</label>
                        <DropDownListComponent
                            dataSource={["Alabama", "Alaska", "Arizona", "Arkansas", "California"]}
                            value={this.state.stateValue}
                            change={(e: any) => this.setState({ stateValue: e.value })}
                        />
                    </div>
                    <div className="form-group">
                        <div className="inline">
                            <CheckBoxComponent
                                checked={this.state.newsletter}
                                change={(e: any) => this.setState({ newsletter: e.checked ?? (e.target && e.target.checked) ?? false })}
                            />
                            <label>Would you like to receive our Newsletter?</label>
                        </div>
                    </div>
                    {/* Action buttons: View Template, Fill Form, Fill And Flatten */}
                    <div className="btn-row">
                        <ButtonComponent
                            cssClass="btn e-btn"
                            content="View Template"
                            onClick={() => this.viewPdf()}
                        />
                        <ButtonComponent
                            cssClass="btn e-btn"
                            content="Fill Form"
                            onClick={() => this.fillPdf('fill')}
                        />
                        <ButtonComponent
                            cssClass="btn e-btn"
                            content="Fill And Flatten"
                            onClick={() => this.fillPdf('flatten')}
                        />
                    </div>
                    <div id="action-description">
                        <p>
                            This sample demonstrates how to fill and flatten the form fields to personalize your PDF document.It is also possible to create, edit, and delete the form fields using the <a href="https://www.syncfusion.com/document-sdk/javascript-pdf-library" target="_blank" rel="noopener" style={{ textDecoration: "none" }}>JavaScript PDF Library</a>.
                        </p>
                    </div>
                    <div id="description">
                        <p>This sample demonstrates the comprehensive form field filling and management features of the Syncfusion
                            JavaScript PDF Library.
                            It showcases how to fill form fields programmatically with data, flatten filled forms into documents, and manage
                            form field properties. The sample demonstrates support for various form field types including text boxes,
                            checkboxes, radio buttons, and dropdown lists for complete form automation and document personalization.</p>

                        <p><strong>Key Features</strong></p>
                        <ul>
                            <li><strong>Form field filling</strong> - Programmatically populate PDF form fields with data and values.</li>
                            <li><strong>Multiple field types</strong> - Support for text fields, checkboxes, radio buttons, dropdown lists,
                                signature fields, and more.</li>
                            <li><strong>Form flattening</strong> - Convert filled form fields into static content for final document
                                distribution.</li>
                            <li><strong>Field value retrieval</strong> - Extract current values from form fields for data processing and
                                storage.</li>
                            <li><strong>Field property management</strong> - Modify field properties including appearance, validation rules,
                                and default values.</li>
                            <li><strong>Dynamic form creation</strong> - Create and add new form fields to PDF documents programmatically.
                            </li>
                        </ul>

                        <p><strong>Documentation Links</strong></p>
                        <ul>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields">Form
                                Fields</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#filling-form-fields-in-an-existing-pdf-document">Filling
                                Form Fields</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#flattening-form-fields-in-a-pdf">Flattening
                                Forms</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/formfields#marking-form-fields-as-read-only">Read-Only Form Fields</a></li>
                        </ul>

                        <p><strong>More Resources</strong></p>
                        <ul>
                            <li><a target="_blank" href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                                PDF Library API Reference</a></li>
                            <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                                Library Overview</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        );
    }
}