"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
* Creates a brochure-style PDF with header, highlighted bullets, two content sections and a footer link.
*/
var React = require("react");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var ej2_pdf_1 = require("@syncfusion/ej2-pdf");
var sample_base_1 = require("../common/sample-base");
var DefaultFunctional = function () {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    /**
     * Function to create the PDF document
     */
    var createPDF = function () {
        // Create a new PDF document and a single page with zero margins
        var pdf = new ej2_pdf_1.PdfDocument();
        var settings = new ej2_pdf_1.PdfPageSettings({ margins: new ej2_pdf_1.PdfMargins(0) });
        var page = pdf.addPage(settings);
        var g = page.graphics;
        // Brushes for coloring various regions (backgrounds, text)
        var gray = new ej2_pdf_1.PdfBrush({ r: 64, g: 64, b: 64 });
        var black = new ej2_pdf_1.PdfBrush({ r: 0, g: 0, b: 0 });
        var white = new ej2_pdf_1.PdfBrush({ r: 255, g: 255, b: 255 });
        var violet = new ej2_pdf_1.PdfBrush({ r: 255, g: 153, b: 255 });
        // Pens for decorative lines separating sections
        var redPen = new ej2_pdf_1.PdfPen({ r: 255, g: 0, b: 0 }, 2);
        var violetPen = new ej2_pdf_1.PdfPen({ r: 148, g: 0, b: 211 }, 2);
        var greenPen = new ej2_pdf_1.PdfPen({ r: 0, g: 128, b: 0 }, 2);
        var bluePen = new ej2_pdf_1.PdfPen({ r: 0, g: 0, b: 255 }, 2);
        // Draw background blocks for header, main area and footer region
        g.drawRectangle({ x: 0, y: 0, width: g.clientSize.width, height: g.clientSize.height }, gray);
        g.drawRectangle({ x: 0, y: 0, width: g.clientSize.width, height: 130 }, black);
        g.drawRectangle({ x: 0, y: 400, width: g.clientSize.width, height: g.clientSize.height - 450 }, white);
        // Header: main title and accent rectangle
        var headerFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 35, ej2_pdf_1.PdfFontStyle.regular);
        g.drawString('Enterprise', headerFont, { x: 10, y: 20, width: 150, height: 200 }, violet);
        // Violet accent below header title
        g.drawRectangle({ x: 10, y: 63, width: 140, height: 35 }, violet);
        // Subheading to the right of the header title
        var subHeadingFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 16, ej2_pdf_1.PdfFontStyle.regular);
        g.drawString('Reporting Solutions', subHeadingFont, { x: 15, y: 70, width: 130, height: 200 }, black);
        // Header bullet points: small highlights under header area
        var yPos = 30;
        var bodyFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 11, ej2_pdf_1.PdfFontStyle.regular);
        var bulletHeaderFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.zapfDingbats, 10, ej2_pdf_1.PdfFontStyle.regular);
        yPos = drawHeaderPoint(g, 'Develop cloud-ready reporting applications in as little as 20% of the time.', yPos, bulletHeaderFont, bodyFont, white, violet);
        yPos = drawHeaderPoint(g, 'Proven, reliable platform thousands of users over the past 10 years.', yPos, bulletHeaderFont, bodyFont, white, violet);
        yPos = drawHeaderPoint(g, 'Microsoft Excel, Word, Adobe PDF, RDL display and editing.', yPos, bulletHeaderFont, bodyFont, white, violet);
        yPos = drawHeaderPoint(g, 'Why start from scratch? Rely on our dependable solution frameworks', yPos, bulletHeaderFont, bodyFont, white, violet);
        // Body content: larger bullet items in the main content area
        yPos += 105;
        var bulletBodyFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.zapfDingbats, 16, ej2_pdf_1.PdfFontStyle.regular);
        var bodyContentFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 17, ej2_pdf_1.PdfFontStyle.regular);
        yPos = drawBodyContent(g, 'Deployment-ready framework tailored to your needs.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'Our architects and developers have years of reporting experience.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'Solutions available for web, desktop, and mobile applications.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'Backed by our end-to-end product maintenance infrastructure.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        yPos = drawBodyContent(g, 'The quickest path from concept to delivery.', yPos, bulletBodyFont, bodyContentFont, white, violet);
        // Section layout: two-column titled sections with separator lines
        var headerBulletsXposition = 45;
        yPos = 350;
        var titleFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 20, ej2_pdf_1.PdfFontStyle.regular);
        // Section 1: The Experts (left column)
        g.drawLine(redPen, { x: headerBulletsXposition, y: yPos + 92 }, { x: headerBulletsXposition, y: yPos + 145 });
        g.drawString('The Experts', titleFont, { x: headerBulletsXposition + 10, y: yPos + 90, width: 150, height: 200 }, black);
        g.drawLine(violetPen, { x: headerBulletsXposition + 280, y: yPos + 92 }, { x: headerBulletsXposition + 280, y: yPos + 145 });
        g.drawString('Accurate Estimates', titleFont, { x: headerBulletsXposition + 290, y: yPos + 90, width: 300, height: 200 }, black);
        g.drawString('A substantial number of .NET reporting applications use our frameworks', bodyFont, { x: headerBulletsXposition + 10, y: yPos + 115, width: 250, height: 200 }, black);
        g.drawString('Given our expertise, you can expect estimates to be accurate.', bodyFont, { x: headerBulletsXposition + 290, y: yPos + 115, width: 250, height: 200 }, black);
        // Section 2: Product Licensing (below / right column)
        yPos += 200;
        g.drawLine(greenPen, { x: headerBulletsXposition, y: yPos + 32 }, { x: headerBulletsXposition, y: yPos + 85 });
        g.drawString('Product Licensing', titleFont, { x: headerBulletsXposition + 10, y: yPos + 30, width: 250, height: 200 }, black);
        g.drawLine(bluePen, { x: headerBulletsXposition + 280, y: yPos + 32 }, { x: headerBulletsXposition + 280, y: yPos + 85 });
        g.drawString('About Syncfusion', titleFont, { x: headerBulletsXposition + 290, y: yPos + 30, width: 250, height: 200 }, black);
        g.drawString('Solution packages can be combined with product licensing for great cost savings.', bodyFont, { x: headerBulletsXposition + 10, y: yPos + 55, width: 250, height: 200 }, black);
        g.drawString('Syncfusion has more than 7,000 customers including large financial institutions and Fortune 100 companies.', bodyFont, { x: headerBulletsXposition + 290, y: yPos + 55, width: 250, height: 200 }, black);
        // Footer: trademark note and clickable web link
        var footerFont = pdf.embedFont(ej2_pdf_1.PdfFontFamily.timesRoman, 8, ej2_pdf_1.PdfFontStyle.italic);
        g.drawString('All trademarks mentioned belong to their owners.', footerFont, { x: 10, y: g.clientSize.height - 30, width: 250, height: 200 }, white);
        var annot = new ej2_pdf_1.PdfTextWebLinkAnnotation({ x: g.clientSize.width - 100, y: g.clientSize.height - 30, width: 70, height: 10 }, { r: 255, g: 255, b: 255 }, null, 0, { text: 'www.syncfusion.com', font: footerFont, url: 'http://www.syncfusion.com' });
        page.annotations.add(annot);
        // Save PDF to file and dispose the document
        pdf.save('Sample.pdf');
        pdf.destroy();
    };
    /**
     * Draw a bullet header point in PDF
     */
    var drawHeaderPoint = function (g, text, y, bulletFont, bodyFont, white, violet) {
        g.drawString('l', bulletFont, { x: 220, y: y, width: 100, height: 100 }, violet);
        g.drawString(text, bodyFont, { x: 240, y: y, width: 400, height: 100 }, white);
        return y + 15;
    };
    /**
     * Draw a bullet body content in PDF
     */
    var drawBodyContent = function (g, text, y, bulletBodyFont, bodyFont, white, violet) {
        g.drawString('3', bulletBodyFont, { x: 35, y: y, width: 100, height: 100 }, violet);
        g.drawString(text, bodyFont, { x: 60, y: y, width: 500, height: 100 }, white);
        return y + 25;
    };
    return (React.createElement("div", null,
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { className: "tablediv", style: { fontSize: '14px' } },
                React.createElement("div", { className: "rowdiv" },
                    React.createElement("div", { className: "celldiv" },
                        React.createElement("table", { width: "100%" },
                            React.createElement("tbody", null,
                                React.createElement("tr", null,
                                    React.createElement("td", null, "Click the button to view a PDF document generated by JavaScript PDF Library. Please note that Adobe Reader or its equivalent is required to view the resultant document.")),
                                React.createElement("tr", null,
                                    React.createElement("td", { align: "left" },
                                        React.createElement("br", null),
                                        React.createElement(ej2_react_buttons_1.ButtonComponent, { id: "successbtn", cssClass: "e-btn", content: "Generate PDF", style: { width: '150px', textTransform: 'capitalize' }, onClick: createPDF }))))))))),
        React.createElement("div", { id: "action-description", style: { marginBottom: '10px' } },
            React.createElement("p", null, "This sample demonstrates how to create a simple PDF document with text and images.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "This sample demonstrates the essential features of the Syncfusion JavaScript PDF Library for creating PDF documents programmatically. It showcases how to create a new PDF document, add pages, insert formatted text, include images, and save the document. This provides a foundation for building more complex documents such as reports, invoices, receipts, certificates, and forms."),
            React.createElement("p", null,
                React.createElement("strong", null, "Key Features")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("strong", null, "Document creation"),
                    " - Create new PDF documents from scratch with a simple and intuitive API."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Page management"),
                    " - Add multiple pages to documents with customizable sizes and orientations."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Text formatting"),
                    " - Insert and format text with various fonts, sizes, colors, and styles."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Image insertion"),
                    " - Add images to PDF documents with support for scaling, positioning, and transparency."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Content positioning"),
                    " - Precisely control the placement of text and images on pages using coordinates."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Document saving"),
                    " - Save and export PDF documents to files with various compression options."),
                React.createElement("li", null,
                    React.createElement("strong", null, "Content enhancement"),
                    " - Add shapes, graphical elements, and visual styling to enhance PDF documents with rich visual content.")),
            React.createElement("p", null,
                React.createElement("strong", null, "Documentation Links")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/overview" }, "Getting Started")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/pdf-document" }, "Creating PDF Documents")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/text" }, "Working with Text")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://help.syncfusion.com/document-processing/pdf/pdf-library/javascript/images" }, "Working with Images"))),
            React.createElement("p", null,
                React.createElement("strong", null, "More Resources")),
            React.createElement("ul", null,
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/javascript/documentation/api/pdf/overview" }, "JavaScript PDF Library API Reference")),
                React.createElement("li", null,
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/document-sdk/javascript-pdf-library" }, "JavaScript PDF Library Overview"))))));
};
exports.default = DefaultFunctional;
