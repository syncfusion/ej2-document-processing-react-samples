import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { PdfDocument, PdfSignatureField, RevocationType } from '@syncfusion/ej2-pdf';

// Load certificate data from file path
const loadCertificateData = async (certPath: string): Promise<Uint8Array> => {
    try {
        const response = await fetch(certPath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        return new Uint8Array(arrayBuffer);
    } catch (error) {
        throw new Error(`Failed to load certificate: ${certPath} - ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
};

// Load PDF document from file path
const loadPdfDocument = async (pdfPath: string): Promise<PdfDocument> => {
    try {
        const response = await fetch(pdfPath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        const uint8Array = new Uint8Array(arrayBuffer);
        return new PdfDocument(uint8Array);
    } catch (error) {
        throw new Error(`Failed to load PDF: ${pdfPath} - ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
};

interface ValidationResult {
    signatureStatus: number;
    isDocumentModified: boolean;
    signerCertificates: any[];
    signatureAlgorithm: string;
    digestAlgorithm: number;
    revocationResult: any;
}

export class DigitalSignatureValidation extends React.Component {
    private resultTextAreaRef = React.createRef<HTMLTextAreaElement>();
    private errorDivRef = React.createRef<HTMLDivElement>();
    private validateBtnRef = React.createRef<any>();

    formatDate = (d: Date): string => {
        if (!d || !(d instanceof Date) || isNaN(d.getTime())) { return 'undefined'; }
        const month: number = d.getUTCMonth() + 1;
        const day: number = d.getUTCDate();
        const year: number = d.getUTCFullYear();
        let hours: number = d.getUTCHours();
        const minutes: string =
            d.getUTCMinutes() < 10 ? '0' + d.getUTCMinutes() : d.getUTCMinutes().toString();

        const seconds: string =
            d.getUTCSeconds() < 10 ? '0' + d.getUTCSeconds() : d.getUTCSeconds().toString();
        const ampm: string = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${month}/${day}/${year} ${hours}:${minutes}:${seconds} ${ampm}`;
    };

    validateSignature = async (): Promise<void> => {
        const resultTextArea = this.resultTextAreaRef.current as HTMLTextAreaElement;
        const errorDiv = this.errorDivRef.current as HTMLElement;
        const validateBtn = (this.validateBtnRef.current as any)?.element as HTMLButtonElement;

        // Clear previous results
        resultTextArea.value = '';
        errorDiv.textContent = '';
        validateBtn.disabled = true;

        try {
            // Load the signed PDF document
            const loaded = await loadPdfDocument('https://document.syncfusion.com/content/pdf-resources/digital-signature.pdf');

            // Retrieve the first signature field
            const signature = loaded.form.fieldAt(0) as PdfSignatureField;

            // Load trusted certificates (Root, Intermediate0, Intermediate1)
            const rootBytes = await loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Root.cer');
            const int0Bytes = await loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate0.cer');
            const int1Bytes = await loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate1.cer');

            // Validate the signature using the trusted certificate collection
            const result = signature.validateSignature({
                trustedCertificates: [rootBytes, int0Bytes, int1Bytes],
                revocationValidationType: RevocationType.ocspAndCrl
            }) as ValidationResult;

            // Enum-to-string maps (matching .NET output labels)
            const statusNames: Record<number, string> = { 0: 'Invalid', 1: 'Valid', 2: 'Unknown' };
            const digestNames: Record<number, string> = { 0: 'SHA1', 1: 'SHA256', 2: 'SHA384', 3: 'SHA512', 4: 'RIPEMD160' };
            const revocNames: Record<number, string> = { 0: 'None', 1: 'Good', 2: 'Unknown', 3: 'Revoked' };

            // Build output matching .NET StringBuilder pattern
            let output: string = '';
            output += `Signature is ${statusNames[result.signatureStatus] ?? result.signatureStatus}\n`;
            output += '----------Validation Summary----------\n';
            if (result.isDocumentModified) {
                output += 'The document has been altered or corrupted since the signature was applied.\n';
            } else {
                output += 'The document has not been modified since the signature was applied.\n';
            }

            // Signature certificate details — use the leaf signer cert from signerCertificates
            const leafCert = result.signerCertificates && result.signerCertificates.length > 0
                ? result.signerCertificates[0].certificate : null;
            if (leafCert) {
                output += `Digitally signed by ${leafCert.issuerSimpleName}\n`;
                output += `Valid From : ${this.formatDate(leafCert.validFrom)}\n`;
                output += `Valid To : ${this.formatDate(leafCert.validTo)}\n`;
            }
            output += `Signature Algorithm : ${result.signatureAlgorithm}\n`;
            output += `Hash Algorithm : ${digestNames[result.digestAlgorithm] ?? result.digestAlgorithm}\n`;

            // Revocation details
            const ocspStatus = result.revocationResult ? result.revocationResult.ocspRevocationStatus : 0;
            output += `OCSP revocation status : ${revocNames[ocspStatus] ?? ocspStatus}\n`;
            output += '\n--------Revocation Information---------\n\n';

            // Iterate signerCertificates for OCSP/CRL details
            if (result.signerCertificates) {
                for (const signerCertificate of result.signerCertificates) {
                    if (signerCertificate.ocspCertificate) {
                        output += '------------OCSP Certificate-------------\n\n';
                        for (const item of signerCertificate.ocspCertificate.certificates) {
                            output += `The OCSP Response was signed by ${item.subject}\n`;
                        }
                        output += `Is Embedded: ${signerCertificate.ocspCertificate.isEmbedded}\n`;
                        output += `ValidFrom: ${this.formatDate(signerCertificate.ocspCertificate.validFrom)}\n`;
                        output += `ValidTo: ${this.formatDate(signerCertificate.ocspCertificate.validTo)}\n\n`;
                        continue;
                    }
                    if (signerCertificate.crlCertificate) {
                        output += '------------CRL Certificate--------------\n\n';
                        for (const item of signerCertificate.crlCertificate.certificates) {
                            output += `The CRL was signed by ${item.subject}\n`;
                        }
                        output += `Is Embedded: ${signerCertificate.crlCertificate.isEmbedded}\n`;
                        output += `ValidFrom: ${this.formatDate(signerCertificate.crlCertificate.validFrom)}\n`;
                        output += `ValidTo: ${this.formatDate(signerCertificate.crlCertificate.validTo)}\n`;
                        break;
                    }
                }
            }

            // Display results in textarea
            resultTextArea.value = output;
            validateBtn.disabled = false;
        } catch (error) {
            errorDiv.textContent = error instanceof Error ? error.message : 'Unknown error';
            validateBtn.disabled = false;
        }
    };

    render(): JSX.Element {
        return (
            <div>
                <style>
                    {`
                        .tablediv {
                            font-size: 14px;
                        }

                        .rowdiv {
                            display: block;
                        }

                        table {
                            width: 100%;
                            border-collapse: collapse;
                        }

                        .loading {
                            display: none;
                            margin-top: 10px;
                            color: #0078d4;
                        }

                        .error {
                            color: #d13438;
                            margin-top: 10px;
                        }
                        #resultTextArea {
                            height: 225px;
                            width: 850px;
                        }
                    `}
                </style>
                <div className="control-section">
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        <span className="rowdiv">
                            Click the button to validate the digital signature using JavaScript PDF Library.
                        </span>
                    </div>
                    <div className="tablediv" style={{ fontSize: '14px' }}>
                        <div className="rowdiv">
                            <div className="celldiv">
                                <table style={{ width: '100%' }}>
                                    <tbody>
                                        <tr>
                                            <td align="left">
                                                <br />
                                                <ButtonComponent
                                                    ref={this.validateBtnRef}
                                                    type="button"
                                                    cssClass="e-btn"
                                                    onClick={this.validateSignature}
                                                >
                                                    Validate Signature
                                                </ButtonComponent>
                                                <div className="error" ref={this.errorDivRef}></div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                    <br />
                    <textarea
                        ref={this.resultTextAreaRef}
                        readOnly={true}
                        className="e-input"
                        id="resultTextArea"
                    />
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>This sample demonstrates how to validate the digital signatures in existing PDF document.</p>
                </div>
                <div id="description">
                    <p>This sample demonstrates the digital signature creation features of the Syncfusion JavaScript PDF Library.
                        It showcases how to digitally sign new PDF documents and sign existing PDF files with X.509 certificates
                        (PFX/P12 files). The sample demonstrates multiple cryptographic standards (CMS and CAdES), various digest
                        algorithms (SHA1, SHA256, SHA384, SHA512, RIPEMD160), and flexible signature types (Standard and Author
                        signatures) for document authentication and non-repudiation.</p>

                    <p><strong>Key Features</strong></p>
                    <ul>
                        <li><strong>Digital signature creation</strong> - Sign PDF documents with X.509 certificates for
                            authentication and non-repudiation.</li>
                        <li><strong>Cryptographic standards</strong> - Support for both CMS (Cryptographic Message Syntax) and CAdES
                            (CMS Advanced Electronic Signatures) standards.</li>
                        <li><strong>Digest algorithms</strong> - Multiple hashing algorithms including SHA1, SHA256, SHA384, SHA512,
                            and RIPEMD160 for flexible security requirements.</li>
                        <li><strong>Signature types</strong> - Support for Standard and Author signature types with different
                            validation behaviors.</li>
                        <li><strong>Certificate handling</strong> - Secure loading and use of private keys from PFX/P12 certificate
                            files with password protection.</li>
                        <li><strong>Signature properties</strong> - Add reason, contact, and location information to digital
                            signatures for audit trails.</li>
                        <li><strong>Long-term validation (LTV)</strong> - Preserve signature validity over time using the
                            <code>enableLTV()</code> method to embed OCSP and CRL revocation information directly into the PDF
                            document for long-term archival and compliance.</li>
                    </ul>

                    <p><strong>Documentation Links</strong></p>
                    <ul>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature">Digital
                            Signature</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#create-signature-with-public-certificates-for-external-signing">Creating
                            Signatures with Public Certificate</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#customizing-the-signature-appearance">Signature
                            Appearance</a></li>
                        <li><a target="_blank"
                            href="https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/digitalsignature#sign-existing-signature-field">Sign
                            Existing Signature Field</a></li>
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
        );
    }
}
