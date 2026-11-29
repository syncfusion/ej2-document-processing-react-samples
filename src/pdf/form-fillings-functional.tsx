// Top-level: Functional React component demonstrating form filling and flattening using Syncfusion PDF library
// Imports: Syncfusion PDF primitives used to read, modify, and save PDF form fields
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
import { updateSampleSection } from '../common/sample-base';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
const TEMPLATE_URL =
    'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf';
export const FormFillingsFunctional: React.FC = () => {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    // --------------------
    // React state (form inputs and UI busy flags)
    // --------------------
    // State: user-entered form values
    const [name, setName] = React.useState<string>('John Milton');
    const [gender, setGender] = React.useState<'Male' | 'Female' | 'Other'>('Male');
    const [dobRaw, setDobRaw] = React.useState<Date | undefined>(new Date('2012-12-05'));
    const [email, setEmail] = React.useState<string>('john.milton@example.com');
    const [stateValue, setStateValue] = React.useState<string>('Alabama');
    const [newsletter, setNewsletter] = React.useState<boolean>(false);
    // UI busy flags to prevent concurrent operations
    const [viewBusy, setViewBusy] = React.useState<boolean>(false);
    const [fillBusy, setFillBusy] = React.useState<boolean>(false);
    // --------------------
    // Helpers: network fetch and client-side download helpers
    // --------------------
    const fetchAsUint8Array = async (url: string): Promise<Uint8Array> => {
        // Fetch PDF bytes from remote resource (no-cache)
        const res = await fetch(url, { cache: 'no-cache' });
        if (!res.ok) {
            throw new Error(`Failed to fetch ${url}`);
        }
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    };
    const downloadBlob = (blob: Blob, fileName: string): void => {
        // Trigger a client-side download and cleanup the object URL
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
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
    const getFormValues = () => {
        // Convert Date to MM/DD/YYYY expected by the PDF field
        let dob = '';
        if (dobRaw) {
            const yyyy = dobRaw.getFullYear();
            const mm = String(dobRaw.getMonth() + 1).padStart(2, '0');
            const dd = String(dobRaw.getDate()).padStart(2, '0');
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
    };
    // --------------------
    // findByName: utility to locate a field in PdfForm by name
    // --------------------
    const findByName = (form: PdfForm, fieldName: string) => {
        for (let i = 0; i < form.count; i++) {
            const field = form.fieldAt(i);
            if (field && field.name === fieldName) {
                return field;
            }
        }
        return undefined;
    };
    // --------------------
    // View template PDF: download the original PDF for inspection
    // --------------------
    const viewPdf = async (): Promise<void> => {
        if (viewBusy) return;
        setViewBusy(true);
        try {
            const pdfBytes = await fetchAsUint8Array(TEMPLATE_URL);
            downloadBlob(
                new Blob(
                    [pdfBytes.buffer as ArrayBuffer],
                    { type: 'application/pdf' }
                ),
                'FormFillings.pdf'
            );
        } catch (err) {
            console.error(err);
            alert('Failed to load the PDF.');
        } finally {
            setViewBusy(false);
        }
    };
    // --------------------
    // Fill / Flatten PDF: populate form fields and optionally flatten the PDF
    // --------------------
    const fillPdf = async (mode: 'fill' | 'flatten'): Promise<void> => {
        if (fillBusy) return;
        setFillBusy(true);
        try {
            const pdfBytes = await fetchAsUint8Array(TEMPLATE_URL);
            const values = getFormValues();
            const pdf = new PdfDocument(pdfBytes);
            const form = pdf.form;
            const nameField = findByName(form, 'name') as PdfTextBoxField | undefined;
            if (nameField) {
                nameField.text = values.name;
                nameField.setAppearance(true);
            }
            const genderField = findByName(
                form,
                'gender'
            ) as PdfRadioButtonListField | undefined;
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
            const dobField = findByName(form, 'dob') as PdfTextBoxField | undefined;
            if (dobField) {
                dobField.text = values.dob;
                dobField.setAppearance(true);
            }
            const emailField = findByName(form, 'email') as PdfTextBoxField | undefined;
            if (emailField) {
                emailField.text = values.email;
                emailField.setAppearance(true);
            }
            const stateField = findByName(
                form,
                'state'
            ) as PdfComboBoxField | undefined;
            if (stateField) {
                for (let i = 0; i < stateField.itemsCount; i++) {
                    const item = stateField._options[i] as any;
                    if (item === values.state) {
                        stateField.selectedIndex = i;
                        break;
                    }
                }
                stateField.setAppearance(true);
            }
            const newsField = findByName(
                form,
                'newsletter'
            ) as PdfCheckBoxField | undefined;
            if (newsField) {
                newsField.checked = values.newsletter;
                newsField.setAppearance(true);
            }
            if (mode === 'flatten') {
                pdf.flatten = true;
            }
            pdf.save(mode === 'flatten' ? 'FormFillFlatten.pdf' : 'FormFillings.pdf');
            pdf.destroy();
        } catch (err) {
            console.error(err);
            alert('Failed to fill the PDF.');
        } finally {
            setFillBusy(false);
        }
    };
    // Render: form controls, buttons and instructional text
    return (
        <>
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
                <div className="card">
                    <p className="description">
                        Please note that Adobe Reader or its equivalent is required to view the resultant document.
                    </p>
                    <div className="form-group">
                        <label>Name</label>
                        <TextBoxComponent
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Gender</label>
                        <DropDownListComponent
                            dataSource={['Male', 'Female', 'Other']}
                            value={gender}
                            onChange={e => setGender(e.target.value as any)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Date of Birth</label>
                        <DatePickerComponent
                            format="yyyy-MM-dd"
                            value={dobRaw}
                            onChange={(e: any) => setDobRaw(e.value as Date | undefined)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Email ID</label>
                        <TextBoxComponent
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>Coming from</label>
                        <DropDownListComponent
                            dataSource={['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California']}
                            value={stateValue}
                            onChange={e => setStateValue(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <div className="inline">
                            <CheckBoxComponent
                                checked={newsletter}
                                onChange={e => setNewsletter(e.target.checked)}
                            />
                            <label>Would you like to receive our Newsletter?</label>
                        </div>
                    </div>
                    <div className="btn-row">
                        <ButtonComponent
                            cssClass="btn e-btn"
                            content="View Template"
                            disabled={viewBusy}
                            onClick={viewPdf}
                        />
                        <ButtonComponent
                            cssClass="btn e-btn"
                            content="Fill Form"
                            disabled={fillBusy}
                            onClick={() => fillPdf('fill')}
                        />
                        <ButtonComponent
                            cssClass="btn e-btn"
                            content="Fill And Flatten"
                            disabled={fillBusy}
                            onClick={() => fillPdf('flatten')}
                        />
                    </div>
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
        </>
    );
};
export default FormFillingsFunctional;