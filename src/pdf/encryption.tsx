import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import {
    PdfDocument, PdfPageSettings, PdfMargins, PdfPage, PdfGraphics, PdfBrush, PdfFont, PdfFontFamily, PdfFontStyle, PdfEncryptionType
} from '@syncfusion/ej2-pdf';

interface EncryptionState {
    encryptionType: string;
    userPassword: string;
    ownerPassword: string;
    noteMessage: string;
    showNote: boolean;
}

export class Encryption extends React.Component<{}, EncryptionState> {
    private userPasswordRef = React.createRef<TextBoxComponent>();
    private ownerPasswordRef = React.createRef<TextBoxComponent>();
    private encryptBtnRef = React.createRef<any>();

    constructor(props: {}) {
        super(props);
        this.state = {
            encryptionType: '128_AES',
            userPassword: 'password',
            ownerPassword: 'syncfusion',
            noteMessage: '',
            showNote: false
        };
    }

    handleEncryptionTypeChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ encryptionType: e.target.value });
    };

    handleUserPasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ userPassword: e.target.value });
    };

    handleOwnerPasswordChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        this.setState({ ownerPassword: e.target.value });
    };

    readFromPdfResources = async (fileName: string): Promise<Uint8Array> => {
        const res = await fetch(fileName);
        if (!res.ok) throw new Error(`Failed to fetch ${fileName}: ${res.status} ${res.statusText}`);
        const buf = await res.arrayBuffer();
        return new Uint8Array(buf);
    };

    encryptPdf = async (): Promise<void> => {
        const { encryptionType, userPassword, ownerPassword } = this.state;

        try {
            // Create PDF document
            const pdf: PdfDocument = new PdfDocument();
            const settings: PdfPageSettings = new PdfPageSettings({ margins: new PdfMargins(0) });
            const page: PdfPage = pdf.addPage(settings);
            const graphics: PdfGraphics = page.graphics;

            // Set up fonts and brushes
            const black: PdfBrush = new PdfBrush({ r: 0, g: 0, b: 0 });
            const font: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 14, PdfFontStyle.bold);
            const smallFont: PdfFont = pdf.embedFont(PdfFontFamily.timesRoman, 11, PdfFontStyle.bold);

            // Map encryption type to PdfEncryptionType enum
            let encType: PdfEncryptionType = PdfEncryptionType.aesBit128;

            switch (encryptionType) {
                case "40_RC4":
                    encType = PdfEncryptionType.rc4Bit40;
                    break;
                case "128_RC4":
                    encType = PdfEncryptionType.rc4Bit128;
                    break;
                case "128_AES":
                    encType = PdfEncryptionType.aesBit128;
                    break;
                case "256_AES":
                    encType = PdfEncryptionType.aesBit256Rev5;
                    break;
                case "256_AES_Revision_6":
                    encType = PdfEncryptionType.aesBit256Rev6;
                    break;
            }

            // Set security with setSecurity method
            pdf.setSecurity({
                userPassword: userPassword,
                ownerPassword: ownerPassword,
                encryptionType: encType
            });

            // Extract key size and algorithm from encryption type
            let keySize = '';
            let algorithm = '';

            if (encryptionType) {
                // Extract key size: 40, 128, or 256
                const keySizeMatch = encryptionType.match(/(\d+)/);
                keySize = keySizeMatch ? keySizeMatch[1] : '';

                // Extract algorithm: RC4 or AES
                if (encryptionType.includes('RC4')) {
                    algorithm = 'RC4';
                } else if (encryptionType.includes('AES')) {
                    algorithm = 'AES';
                }
            }

            // Create content text
            const text = "Security options:\n\n" +
                `KeySize: ${keySize}\n\n` +
                `Encryption Algorithm: ${algorithm}\n\n` +
                `Owner Password: ${ownerPassword}\n\n` +
                `Permissions: Print, FullQualityPrint\n\n` +
                `User Password: ${userPassword}`;

            // Draw text on page
            graphics.drawString("Document is Encrypted with following settings", font, { x: 10, y: 20, width: 500, height: 100 }, black);
            graphics.drawString(text, smallFont, { x: 40, y: 80, width: 500, height: 400 }, black);

            // Save and download PDF
            pdf.save('Secure.pdf');
            pdf.destroy();

            this.showNote('PDF encrypted and downloaded successfully!');
        } catch (error) {
            this.showNote(error instanceof Error ? error.message : 'An error occurred during encryption');
        }
    };

    showNote = (msg: string): void => {
        this.setState({ noteMessage: msg, showNote: true });
        setTimeout(() => this.hideNote(), 5000);
    };

    hideNote = (): void => {
        this.setState({ showNote: false });
    };

    render(): JSX.Element {
        const { encryptionType, userPassword, ownerPassword, noteMessage, showNote } = this.state;

        return (
            <div>
                <style>
                    {`
                        .control-section {
                            padding: 12px;
                        }
                        
                        #ownerPassword, #userPassword{
                            background: transparent;
                        }

                        .tablediv {
                            margin-top: 20px;
                        }

                        .form-group label {
                            font-weight: 600;
                        }

                        .radio-label {
                            display: inline-flex;
                            align-items: center;
                            margin-right: 30px;
                            margin-top: 7px;
                            cursor: pointer;
                            font-weight: normal;
                        }

                        .radio-label input[type="radio"] {
                            margin-right: 8px;
                            margin-top: -1px;
                            cursor: pointer;
                        }

                        .card {
                            border: 1px solid var(--e-border-color, #ddd);
                            border-radius: 4px;
                            margin-bottom: 16px;
                            background: transparent;
                        }

                        .card-title {
                            font-weight: 600;
                            padding: 10px 12px;
                            border-bottom: 1px solid var(--e-border-color, #eee);
                            background: transparent;
                        }

                        .e-label {
                            min-width: 200px;
                            color: inherit;
                            font-weight: bold;
                        }

                        .card-body {
                            padding: 12px;
                        }

                        .form-row {
                            display: flex;
                            align-items: center;
                            gap: 12px;
                            margin-bottom: 16px;
                            flex-wrap: wrap;
                        }

                        .form-group {
                            display: flex;
                            flex-wrap: wrap;
                            gap: 12px;
                            margin-bottom: 0px;
                            align-items: center;
                        }

                        input[type="text"],
                        input[type="password"],
                        select {
                            width: 300px;
                            max-width: 100%;
                            padding: 8px 12px;
                            border: 1px solid var(--e-border-color, #ccc);
                            border-radius: 4px;
                            font-size: 14px;
                            color: inherit;
                            box-sizing: border-box;
                        }

                        .create-btn-row {
                            display: flex;
                            gap: 12px;
                            margin-top: 10px;
                        }

                        #encryptPdfBtn {
                            width: 150px;
                        }

                        .note-message {
                            position: fixed;
                            top: 20px;
                            right: 20px;
                            background-color: #4caf50;
                            color: white;
                            padding: 16px;
                            border-radius: 4px;
                            z-index: 10000;
                            max-width: 300px;
                            display: ${showNote ? 'block' : 'none'};
                        }
                    `}
                </style>
                <div className="control-section">
                    <div style={{ fontSize: '14px' }}>
                        <p>Click the button below to view a PDF created with JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.</p>
                    </div>

                    <div className="tablediv" style={{ fontSize: '14px', marginTop: '20px' }}>
                        <div className="card">
                            <div className="card-title">Encryption Settings</div>
                            <div className="card-body">
                                <div className="form-row">
                                    <label className="e-label">Encryption Type:</label>
                                    <div className="form-group">
                                        <label className="radio-label">
                                            <input
                                                type="radio"
                                                className="radio-btn"
                                                id="encrypt40RC4"
                                                name="encryptionType"
                                                value="40_RC4"
                                                checked={encryptionType === '40_RC4'}
                                                onChange={this.handleEncryptionTypeChange}
                                            />
                                            40 Bit RC4
                                        </label>
                                        <label className="radio-label">
                                            <input
                                                type="radio"
                                                className="radio-btn"
                                                id="encrypt128RC4"
                                                name="encryptionType"
                                                value="128_RC4"
                                                checked={encryptionType === '128_RC4'}
                                                onChange={this.handleEncryptionTypeChange}
                                            />
                                            128 Bit RC4
                                        </label>
                                        <label className="radio-label">
                                            <input
                                                type="radio"
                                                className="radio-btn"
                                                id="encrypt128AES"
                                                name="encryptionType"
                                                value="128_AES"
                                                checked={encryptionType === '128_AES'}
                                                onChange={this.handleEncryptionTypeChange}
                                            />
                                            128 Bit AES
                                        </label>
                                        <label className="radio-label">
                                            <input
                                                type="radio"
                                                className="radio-btn"
                                                id="encrypt256AES"
                                                name="encryptionType"
                                                value="256_AES"
                                                checked={encryptionType === '256_AES'}
                                                onChange={this.handleEncryptionTypeChange}
                                            />
                                            256 Bit AES
                                        </label>
                                        <label className="radio-label">
                                            <input
                                                type="radio"
                                                className="radio-btn"
                                                id="encrypt256Rev6"
                                                name="encryptionType"
                                                value="256_AES_Revision_6"
                                                checked={encryptionType === '256_AES_Revision_6'}
                                                onChange={this.handleEncryptionTypeChange}
                                            />
                                            256 Bit AES Revision 6
                                        </label>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <label className="e-label" htmlFor="userPassword">User Password:</label>
                                    <input
                                        type="text"
                                        id="userPassword"
                                        placeholder="Enter user password"
                                        value={userPassword}
                                        onChange={this.handleUserPasswordChange}
                                    />
                                </div>

                                <div className="form-row">
                                    <label className="e-label" htmlFor="ownerPassword">Owner Password:</label>
                                    <input
                                        type="text"
                                        id="ownerPassword"
                                        placeholder="Enter owner password"
                                        value={ownerPassword}
                                        onChange={this.handleOwnerPasswordChange}
                                    />
                                </div>

                                <div className="create-btn-row">
                                    <ButtonComponent
                                        ref={this.encryptBtnRef}
                                        id="encryptPdfBtn"
                                        onClick={this.encryptPdf}
                                    >
                                        Encrypt PDF
                                    </ButtonComponent>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="action-description" style={{ marginBottom: '10px' }}>
                        <p>
                            This sample demonstrates how to encrypt the PDF document with encryption standards like 40-bit RC4, 128-bit RC4, 128-bit AES, 256-bit AES Revision 6 (PDF 1.7 Extension Level 3) and advanced encryption standard 256-bit AES Revision 6 (PDF 2.0) to protect documents against unauthorized access.
                        </p>
                    </div>
                    <div id="description">
                        <p>This sample demonstrates the PDF encryption and password protection features of the Syncfusion
                            JavaScript PDF Library.
                            It showcases creating encrypted PDF documents with multiple encryption standards (40-bit RC4, 128-bit RC4,
                            128-bit AES, 256-bit AES, and 256-bit AES Revision 6). The sample demonstrates how to set user and owner
                            passwords for access control, manage document permissions, and protect sensitive documents against
                            unauthorized access.</p>

                        <p><strong>Key Features</strong></p>
                        <ul>
                            <li><strong>Multiple encryption standards</strong> - Support for 40-bit RC4, 128-bit RC4, 128-bit AES,
                                256-bit AES (PDF 1.7), and 256-bit AES Revision 6 (PDF 2.0) encryption.</li>
                            <li><strong>User password protection</strong> - Set user passwords to restrict document opening and require
                                authentication.</li>
                            <li><strong>Owner password control</strong> - Set owner passwords to control permissions and enable document
                                editing by authorized users only.</li>
                            <li><strong>Dual password support</strong> - Apply both user and owner passwords for comprehensive access
                                and permission control.</li>
                            <li><strong>Permission management</strong> - Control specific user permissions including printing, copying,
                                editing, and annotation capabilities.</li>
                            <li><strong>Password modification</strong> - Change or remove passwords from existing encrypted documents.
                            </li>
                        </ul>

                        <p><strong>Documentation Links</strong></p>
                        <ul>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption">Encryption</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#protect-an-existing-pdf-document">Protect an Existing PDF Document</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#changing-the-password-of-a-pdf-document">Changing
                                Passwords</a></li>
                            <li><a target="_blank"
                                href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/encryption#change-the-permissions-of-a-pdf-document">Managing
                                Permissions</a></li>
                        </ul>

                        <p><strong>More Resources</strong></p>
                        <ul>
                            <li><a target="_blank"
                                href="https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview">JavaScript
                                PDF Library API Reference</a></li>
                            <li><a target="_blank" href="https://www.syncfusion.com/document-sdk/javascript-pdf-library">JavaScript PDF
                                Library Overview</a></li>
                        </ul>
                    </div>
                </div>
                {showNote && (
                    <div className="note-message">
                        {noteMessage}
                    </div>
                )}
            </div>
        );
    }
}
