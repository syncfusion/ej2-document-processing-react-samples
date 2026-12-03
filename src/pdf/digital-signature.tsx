import * as React from 'react';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import {
    PdfDocument,
    PdfSignatureField,
    PdfSignature,
    CryptographicStandard,
    DigestAlgorithm,
    PdfBitmap
} from '@syncfusion/ej2-pdf';
import { updateSampleSection } from '../common/sample-base';

const readFromPdfResources = async (url: string) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch resource ${url}: ${res.status} ${res.statusText}`);
    const buf = await res.arrayBuffer();
    return new Uint8Array(buf);
};

export class DigitalSignature extends React.Component {
    componentDidMount(): void {
        // wire file inputs to display chosen names
        const srcInput = document.getElementById('sourceFile') as HTMLInputElement | null;
        const certInput = document.getElementById('certFile') as HTMLInputElement | null;
        const srcNameSpan = document.getElementById('sourceFileName') as HTMLElement | null;
        const certNameSpan = document.getElementById('certFileName') as HTMLElement | null;
        if (srcInput && srcNameSpan) {
            srcInput.addEventListener('change', () => {
                const f = srcInput.files && srcInput.files[0];
                srcNameSpan.textContent = f ? f.name : 'No file chosen';
            });
        }
        if (certInput && certNameSpan) {
            certInput.addEventListener('change', () => {
                const f = certInput.files && certInput.files[0];
                certNameSpan.textContent = f ? f.name : 'No file chosen';
            });
        }
        // Using React TextBoxComponent in JSX instead of imperative initialization
    }

    getSelectedRadio(name: string): string | null {
        const el = document.querySelector(`input[name="${name}"]:checked`) as HTMLInputElement | null;
        return el ? el.value : null;
    }

    mapCryptoStandard(val: string | null) {
        return val === 'CAdES' ? CryptographicStandard.cades : CryptographicStandard.cms;
    }

    mapDigestAlgorithm(val: string | null) {
        switch (val) {
            case 'SHA1': return DigestAlgorithm.sha1;
            case 'SHA384': return DigestAlgorithm.sha384;
            case 'SHA512': return DigestAlgorithm.sha512;
            case 'RIPEMD160': return DigestAlgorithm.ripemd160;
            default: return DigestAlgorithm.sha256;
        }
    }

    signPdf(pdfBytes: Uint8Array, options: any): void {
        const pdf = new PdfDocument(pdfBytes);
        const page = pdf.getPage(0);
        const signatureField = new PdfSignatureField(page, options.fieldName || 'Signature', { x: 20, y: 20, width: 200, height: 100 });
        const sigOptions: any = {
            cryptographicStandard: this.mapCryptoStandard(options.crypto),
            digestAlgorithm: this.mapDigestAlgorithm(options.digest),
            contactInfo: options.contact || '',
            locationInfo: options.location || '',
            reason: options.reason || ''
        };
        if (options.author === true) sigOptions.certify = true;
        const signature = PdfSignature.create(options.pfxData, options.password, sigOptions);
        signatureField.setSignature(signature);
        pdf.form.add(signatureField);
        if (options.logoBytes) {
            const app = signatureField.getAppearance();
            const logo = new PdfBitmap(options.logoBytes);
            app.normal.graphics.drawImage(logo, { x: 20, y: 20, width: 120, height: 50 });
        }
        pdf.save(options.outputName);
        pdf.destroy();
    }

    async createAndSignPdf(): Promise<void> {
        const crypto = this.getSelectedRadio('cryptoStandard');
        const digest = this.getSelectedRadio('digestAlgo');
        const sigType = this.getSelectedRadio('signatureType');
        const [pdfBytes, pfxBytes, logoBytes] = await Promise.all([
            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf'),
            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/PDF.pfx'),
            readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png')
        ]);
        this.signPdf(pdfBytes, {
            crypto,
            digest,
            pfxData: pfxBytes,
            password: 'password123',
            contact: 'johndoe@owned.us',
            location: 'Honolulu, Hawaii',
            reason: sigType === 'Author' ? 'I am author of this document.' : 'Approved.',
            logoBytes,
            outputName: 'SignedPDF.pdf',
            author: sigType === 'Author'
        });
    }

    async signExistingPdf(): Promise<void> {
        const sourceInput = document.getElementById('sourceFile') as HTMLInputElement | null;
        const certInput = document.getElementById('certFile') as HTMLInputElement | null;
        const passwordEl = document.getElementById('certPassword') as HTMLInputElement | null;
        const reasonEl = document.getElementById('reason') as HTMLInputElement | null;
        const contactEl = document.getElementById('contact') as HTMLInputElement | null;
        const locationEl = document.getElementById('location') as HTMLInputElement | null;
        const password = (passwordEl?.value || '').trim();
        const reason = (reasonEl?.value || '').trim();
        const contact = (contactEl?.value || '').trim();
        const location = (locationEl?.value || '').trim();
        if (!sourceInput?.files?.length || !certInput?.files?.length || !password || !reason || !contact || !location) {
            let host = document.getElementById('noteMessage') as HTMLDivElement | null;
            if (!host) {
                host = document.createElement('div');
                host.id = 'noteMessage';
                host.style.color = '#b00020';
                host.style.fontWeight = '600';
                const controlSection = document.querySelector('.control-section') as HTMLElement | null || document.body;
                controlSection.insertBefore(host, controlSection.firstChild);
            }
            host.textContent = 'NOTE: Fill all fields and then create PDF';
            return;
        }
        const srcBuf = await sourceInput.files[0].arrayBuffer();
        const pfxBuf = await certInput.files[0].arrayBuffer();
        const logoBytes = await readFromPdfResources('https://cdn.syncfusion.com/content/pdf-resources/logo.png');
        this.signPdf(new Uint8Array(srcBuf), {
            crypto: this.getSelectedRadio('cryptoStandard'),
            digest: this.getSelectedRadio('digestAlgo'),
            pfxData: new Uint8Array(pfxBuf),
            password,
            contact,
            location,
            reason,
            logoBytes,
            outputName: 'SignedPDF.pdf'
        });
    }

    render(): JSX.Element {
        return (
            <div className="control-section">
                <div style={{ fontSize: 14 }}>
                    <table>
                        <tbody>
                            <tr>
                                <td>
                                    Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="tablediv" style={{ marginTop: 20 }}>
                    <div className="card">
                        <div className="card-title">Signature Settings</div>
                        <div className="card-body">
                            <div className="form-row">
                                <label className="form-label">Cryptographic Standard:</label>
                                <div className="form-group">
                                    <label><input type="radio" name="cryptoStandard" value="CMS" defaultChecked /> CMS</label>
                                    <label><input type="radio" name="cryptoStandard" value="CAdES" /> CAdES</label>
                                </div>
                            </div>
                            <div className="form-row">
                                <label className="form-label">Digest Algorithm:</label>
                                <div className="form-group">
                                    <label><input type="radio" name="digestAlgo" value="SHA1" /> SHA1</label>
                                    <label><input type="radio" name="digestAlgo" value="SHA256" defaultChecked /> SHA256</label>
                                    <label><input type="radio" name="digestAlgo" value="SHA384" /> SHA384</label>
                                    <label><input type="radio" name="digestAlgo" value="SHA512" /> SHA512</label>
                                    <label><input type="radio" name="digestAlgo" value="RIPEMD160" /> RIPEMD160</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-title">Sign new PDF document</div>
                        <div className="card-body">
                            <div className="form-row">
                                <label className="form-label">Signature Type:</label>
                                <div className="form-group">
                                    <label><input type="radio" name="signatureType" value="Standard" defaultChecked /> Standard</label>
                                    <label><input type="radio" name="signatureType" value="Author" /> Author</label>
                                </div>
                            </div>
                            <ButtonComponent cssClass="e-btn" content="Create and Sign PDF" onClick={this.createAndSignPdf.bind(this)} />
                        </div>
                    </div>

                    <div className="card">
                        <div className="card-title">Sign existing PDF document</div>
                        <div className="card-body">
                            <div className="form-row">
                                <label className="form-label" htmlFor="sourceFile">Source</label>
                                <input id="sourceFile" className="file-input" type="file" accept=".pdf" />
                                <label htmlFor="sourceFile" className="e-btn file-btn">Choose File</label>
                                <span id="sourceFileName" className="file-name" style={{ marginLeft: '10px' }}>No file chosen</span>
                            </div>
                            <div className="form-row">
                                <label className="form-label" htmlFor="certFile">Certificate</label>
                                <input id="certFile" className="file-input" type="file" accept=".pfx,.p12" />
                                <label htmlFor="certFile" className="e-btn file-btn">Choose File</label>
                                <span id="certFileName" className="file-name" style={{ marginLeft: '10px' }}>No file chosen</span>
                            </div>
                            <div className="form-row">
                                <label className="form-label" htmlFor="certPassword">Password</label>
                                <TextBoxComponent id="certPassword" cssClass="e-filled" placeholder="Password" type="password" width="300px" showClearButton={false} />
                            </div>
                            <div className="form-row">
                                <label className="form-label" htmlFor="reason">Reason</label>
                                <TextBoxComponent id="reason" cssClass="e-filled" placeholder="Reason" width="300px" showClearButton={true} />
                            </div>
                            <div className="form-row">
                                <label className="form-label" htmlFor="contact">Contact</label>
                                <TextBoxComponent id="contact" cssClass="e-filled" placeholder="Contact" width="300px" showClearButton={true} />
                            </div>
                            <div className="form-row">
                                <label className="form-label" htmlFor="location">Location</label>
                                <TextBoxComponent id="location" cssClass="e-filled" placeholder="Location" width="300px" showClearButton={true} />
                            </div>
                            <ButtonComponent cssClass="e-btn" content="Sign PDF" style={{ width: '150px', textTransform: 'capitalize' }} onClick={this.signExistingPdf.bind(this)} />
                        </div>
                    </div>
                </div>
                <div id="action-description" style={{ marginBottom: '10px' }}>
                    <p>This sample demonstrates how to digitally sign the PDF document with the PFX certificate file. It is possible to digitally sign with X509 certificates such as .pfx files with private keys.</p>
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
                <style>{`
                    .control-section { padding: 12px; }
                    .card { border: 1px solid #ddd; border-radius: 4px; margin-bottom: 16px; background: #fff; }
                    .card-title { font-weight: 600; padding: 10px 12px; border-bottom: 1px solid #eee; background: #f9f9f9; }
                    .card-body { padding: 12px; }
                    .form-row { display: flex; align-items: center; gap: 12px; margin-bottom: 10px; flex-wrap: wrap; }
                    .form-label { min-width: 200px; color: #333; }
                    .form-group label { margin-right: 16px; }
                    input[type="text"], input[type="password"], input[type="file"] { width: 300px; max-width: 100%; }
                    input[type="radio"] { margin-top: 16px; }
                    .control-section .file-input { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border:0; }
                    .file-name { color: #6b7280; }
                `}</style>
            </div>
        );
    }
}

export default DigitalSignature;
