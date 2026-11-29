import {
    Presentation,
    HorizontalAlignmentType,
    SlideLayoutType,
    TextSpacingType
} from '@syncfusion/ej2-pptx';

async function fetchBytes(url: string): Promise<Uint8Array> {
    const response = await fetch(url, { cache: 'no-cache' });

    if (!response.ok) {
        throw new Error(
            `Failed to load ${url}: ${response.status} ${response.statusText}`
        );
    }

    return new Uint8Array(await response.arrayBuffer());
}

export async function createPresentation(): Promise<void> {
    const IMAGE_URL1 =
        'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';

    const IMAGE_URL2 =
        'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';

    const presentation = Presentation.create();

    const cycleLogo = await fetchBytes(IMAGE_URL1);
    const adventure = await fetchBytes(IMAGE_URL2);

    // Slide 1

    const firstSlide = presentation.slides.add();

    const titleBox1 = firstSlide.shapes.addTextBox({
        bounds: {
            x: 55,
            y: 23,
            width: 853,
            height: 72
        }
    });

    const titlePara1 = titleBox1.textBody!.addParagraph();
    titlePara1.horizontalAlignment = HorizontalAlignmentType.Center;

    const titleText1 =
        titlePara1.addTextPart('Adventure Works Cycles');
    titleText1.font.fontSize = 36;

    const contentBox = firstSlide.shapes.addTextBox({
        bounds: {
            x: 66,
            y: 132,
            width: 543,
            height: 350
        }
    });

    const para1 = contentBox.textBody!.addParagraph();
    para1.firstLineIndent = -22;

    para1.addTextPart(
        'Adventure Works Cycles, the fictitious company on which the Adventure Works sample databases are based, is a large, multinational manufacturing company.'
    );

    const para2 = contentBox.textBody!.addParagraph();
    para2.firstLineIndent = -22;

    para2.addTextPart(
        'The company manufactures and sells metal and composite bicycles to North American, European, and Asian commercial markets. While its base operation is located in Bothell, Washington, with 290 employees, several regional sales teams are located throughout their market base.'
    );

    firstSlide.shapes.addPicture({
        data: cycleLogo,
        bounds: {
            x: 620,
            y: 246,
            width: 328,
            height: 123
        }
    });

    // Slide 2

    const secondSlide = presentation.slides.add();

    const titleBox2 = secondSlide.shapes.addTextBox({
        bounds: {
            x: 62,
            y: 22,
            width: 830,
            height: 66
        }
    });

    const titlePara2 = titleBox2.textBody!.addParagraph();
    titlePara2.horizontalAlignment = HorizontalAlignmentType.Center;

    const titleText2 =
        titlePara2.addTextPart('About Adventure Works Cycles');

    titleText2.font.fontName = 'Calibri';
    titleText2.font.fontSize = 40;

    secondSlide.shapes.addPicture({
        data: adventure,
        bounds: {
            x: 172,
            y: 155,
            width: 643,
            height: 256
        }
    });

    // Save
    await presentation.save('CreatePresentation.pptx');
}

export async function createPresentationWithChart(): Promise<void> {
    const presentation = Presentation.create();
    const slide = presentation.slides.add(); // Blank layout

    const chart = await slide.addChart({
        type: 'ColumnClustered',
        name: 'Crescent City',
        bounds: { x: 1.93 * 72, y: 0.31 * 72, width: 9.48 * 72, height: 6.89 * 72 },
    });

    chart.hasTitle = true;
    await chart.applyHasTitle(true);
    await chart.applyChartTitle('Crescent City, CA');

    // All 12 months
    const months = ['Jan', 'Feb', 'March', 'Apr', 'May', 'June',
                    'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    await chart.setSeriesCategoryCells(0, months);

    await chart.replaceSeriesFormulas(0, {
        title: 'Precipitation,in.',
        categoryLabels: 'Sheet1!$A$2:$A$13',   // ← 12 rows
        values: 'Sheet1!$B$2:$B$13',           // ← 12 rows
    });
    await chart.setSeriesValueCells(0, [10.5, 15.7, 15.9, 10.2, 13.1, 13.3, 12.1, 13, 15.5, 13.4, 11.1, 13.8]);

    await chart.setSeriesCategoryCells(0, months);

    // Series 2 — full 12-row ranges
    await chart.addSeries({
        title: 'Temperature,deg.F',
        categoryLabels: 'Sheet1!$A$2:$A$13',   // ← 12 rows
        values: 'Sheet1!$C$2:$C$13',           // ← 12 rows
    });
    await chart.setSeriesValueCells(1, [12.4, 15.8, 9.7, 17.2, 6.5, 13.9, 11.3, 16.7, 8.8, 14.1, 10.6, 7.9]);

    // PrimaryCategoryAxis.CategoryLabels — 12 rows too
    const categoryAxis = chart.primaryCategoryAxis;
    await chart.commitPrimaryCategoryAxis(categoryAxis);

    await chart.commitPrimaryValueAxis({
        title: 'Precipitation,in.',
        maximumValue: 18,
        numberFormat: '0.0',
    });
    await chart.commitSeriesFormat(0, {
        fill: { type: 'solid', foreColor: 'DDA0DD' },
        line: { color: 'DDA0DD', weightPt: 1 },
    });
    await chart.applyHasLegend(true);
    await chart.commitLegend({ position: 'bottom' });

    await chart.commitChartArea({ fill: { type: 'solid', foreColor: 'FFFFFF' } });
    await chart.commitPlotArea({ fill: { type: 'solid', foreColor: 'FFFFFF' } });
    await chart.commitPlotArea({ line: { color: 'D9D9D9', weightPt: 1 } });

    await chart.refresh();
    await presentation.save('Chart.pptx');
}

export async function createPresentationWithTable(): Promise<void> {
    // Create a presentation instance.
    const presentation = Presentation.create();

    // Add a blank slide.
    const slide = presentation.slides.add();

    // --- Title Text Box ---
    const titleTextBox = slide.shapes.addTextBox({
        bounds: {
            x: 1.17 * 72,
            y: 0,
            width: 11 * 72,
            height: 1.76 * 72,
        },
        name: 'Title',
    });

    const titleTextBody = titleTextBox.textBody;
    const titleParagraph = titleTextBody?.addParagraph();

    if (titleParagraph) {
        titleParagraph.horizontalAlignment = HorizontalAlignmentType.Center;

        const titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');
        titleTextPart.font.fontName = 'Arial';
        titleTextPart.font.fontSize = 28;
        titleTextPart.font.bold = true;
    }

    // --- Table ---
    const table = slide.addTable({
        rows: 10,
        columns: 9,
        name: 'PerformanceTable',
        xfrm: {
            x: 0.86 * 72,
            y: 1.33 * 72,
            width: 11.9 * 72,
            height: 5.26 * 72,
        },
    });

    // --- Header Row ---
    const headerValues: string[] = [
        'Month',
        'Product A',
        'Product B',
        'Product C',
        'Product D',
        'Product E',
        'Product F',
        'Average',
        'Target',
    ];

    for (let columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
        const headerCell = table.getCell(0, columnIndex);

        headerCell.setDirectCellProperties({
            anchor: 'ctr',
        });

        const headerTextBody = headerCell.textBody;
        if (!headerTextBody) {
            continue;
        }

        const headerParagraph = headerTextBody.paragraphs[0] ?? headerTextBody.addParagraph();

        headerParagraph.horizontalAlignment = HorizontalAlignmentType.Center;

        const headerTextPart = headerParagraph.addTextPart(
            headerValues[columnIndex]
        );

        headerTextPart.font.fontName = 'Arial';
        headerTextPart.font.fontSize = 14;
        headerTextPart.font.bold = true;
    }

    // --- Table Data ---
    const salesData: string[][] = [
        ['Jan', '20000', '4200', '8000', '12000', '4700', '15000', '9000', '10000'],
        ['Feb', '30000', '12000', '4200', '14000', '12000', '16000', '12000', '15000'],
        ['Mar', '43000', '30000', '15000', '20000', '15000', '11000', '22000', '20000'],
        ['Apr', '35000', '27000', '21000', '25000', '21000', '14000', '23800', '25000'],
        ['May', '40000', '33000', '26000', '30000', '25000', '17000', '28500', '30000'],
        ['Jun', '50000', '41000', '33000', '36000', '33000', '20000', '35500', '35000'],
        ['Jul', '55000', '45000', '39000', '40000', '37000', '22000', '39700', '40000'],
        ['Aug', '60000', '48000', '42000', '45000', '40000', '25000', '43300', '45000'],
        ['Sep', '63000', '52000', '48000', '48000', '44000', '27000', '46700', '50000'],
    ];

    // Populate table rows.
    for (let rowIndex = 0; rowIndex < salesData.length; rowIndex++) {
        for (let columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
            const dataCell = table.getCell(rowIndex + 1, columnIndex);

            const cellTextBody = dataCell.textBody;
            if (!cellTextBody) {
                continue;
            }

            const cellParagraph = cellTextBody.paragraphs[0] ?? cellTextBody.addParagraph();

            cellParagraph.horizontalAlignment = HorizontalAlignmentType.Left;

            const cellTextPart = cellParagraph.addTextPart(
                salesData[rowIndex][columnIndex]
            );

            cellTextPart.font.fontName = 'Arial';
            cellTextPart.font.fontSize = 14;
        }
    }

    // Save & Download
    await presentation.save('TablePresentation.pptx');
}

export async function createPresentationWithSlide(): Promise<void> {
	    const PT: number = 72;      // 1 inch = 72 points
	    const SLIDE_W: number = 960; // 13.33" widescreen (sldSz 12192000 EMU / 12700)
	    const SLIDE_H: number = 540; // 7.5"  (sldSz  6858000 EMU / 12700)
	    const IMAGE_URL1: string = 'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';

        // Create a presentation instance.
        const presentation = Presentation.create();
    
        // =====================================================================
        // SLIDE 1: Title Only layout — centered title
        // =====================================================================
        const slide1 = presentation.slides.add({ layout: SlideLayoutType.TitleOnly });
    
        const titleW: number = 10.32 * PT;
        const titleH: number = 2 * PT;
    
        const titleBox = slide1.shapes.addTextBox({
            bounds: {
                // horizontally centered: (960 - 743.04) / 2
                x: (SLIDE_W - titleW) / 2,
                // vertically centered: (540 - 144) / 2 — centers the block on the page
                y: (SLIDE_H - titleH) / 2,
                width: titleW,
                height: titleH
            },
            name: 'Title 1'
        });
    
        const titlePara = titleBox.textBody.addParagraph();
        if (titlePara) {
            titlePara.horizontalAlignment = HorizontalAlignmentType.Center;
            const titleRun = titlePara.addTextPart('ESSENTIAL PRESENTATION');
            titleRun.font.fontName = 'HelveticaNeue LT 65 Medium';
            titleRun.font.fontSize = 48;
            titleRun.font.bold = true;
        }
    
        // =====================================================================
        // SLIDE 2: Section Header layout — heading + lorem paragraphs
        // =====================================================================
        const slide2 = presentation.slides.add({ layout: SlideLayoutType.SectionHeader });
    
        const headingBox = slide2.shapes.addTextBox({
            bounds: {
                x: 0.77 * PT,
                y: 0.32 * PT,
                width: 7.96 * PT,
                height: 0.99 * PT
            },
            name: 'Heading'
        });
        const headingRun = headingBox.textBody.addParagraph().addTextPart('Slide with simple text');
        if (headingRun) {
            headingRun.font.fontName = 'Helvetica CE 35 Thin';
            headingRun.font.fontSize = 40;
        }
    
        const LOREM: string[] = [
            'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
            'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
            'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
            'Vestibulum duis integer diam mi libero felis, sollicitudin id dictum etiam blandit lacus, ac condimentum magna dictumst interdum et,',
            'nam commodo mi habitasse enim fringilla nunc, amet aliquam sapien per tortor luctus. Conubia voluptates at nunc, congue lectus, malesuada nulla.',
            '',
            'Rutrum quo morbi, feugiat sed mi turpis, ac cursus integer ornare dolor. Purus dui in et tincidunt, sed eros pede adipiscing tellus, est suscipit nulla,',
            'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
            'arcu nec fringilla vel aliquam, mollis lorem rerum hac vestibulum ante nullam. Volutpat a lectus, lorem pulvinar quis. Lobortis vehicula in imperdiet orci urna.'
        ];
    
        const bodyBox = slide2.shapes.addTextBox({
            bounds: {
                x: 1.21 * PT,
                y: 1.66 * PT,
                width: 10.08 * PT,
                height: 5.13 * PT
            },
            name: 'Content'
        });
        if (bodyBox.textBody) {
            for (const text of LOREM) {
                const para = bodyBox.textBody.addParagraph();
                para.lineSpacing = { type: TextSpacingType.Points, value: 21 };
                para.horizontalAlignment = HorizontalAlignmentType.Left;
                const run = para.addTextPart(text);
                run.font.fontName = 'Calibri (Body)';
                run.font.fontSize = 15;
            }
        }
    
        // =====================================================================
        // SLIDE 3: Two Content layout — image with caption text
        // =====================================================================
        const slide3 = presentation.slides.add({ layout: SlideLayoutType.TwoContent });
    
        const titleBox3 = slide3.shapes.addTextBox({
            bounds: {
                x: 0.77 * PT,
                y: 0.32 * PT,
                width: 7.96 * PT,
                height: 0.99 * PT
            },
            name: 'Title'
        });
        const titleRun3 = titleBox3.textBody.addParagraph().addTextPart('Slide with Image');
        if (titleRun3) {
            titleRun3.font.fontName = 'Helvetica CE 35 Thin';
            titleRun3.font.fontSize = 40;
        }
    
        // Caption / description text (right side, 16pt Helvetica CE 35 Thin)
        const CAPTION: string[] = [
            'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
            'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
            'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.'
        ];
    
        const captionBox = slide3.shapes.addTextBox({
            bounds: {
                x: 8.03 * PT,
                y: 1.96 * PT,
                width: 4.39 * PT,
                height: 4.53 * PT
            },
            name: 'Caption'
        });
        if (captionBox.textBody) {
            for (const text of CAPTION) {
                const para = captionBox.textBody.addParagraph();
                para.horizontalAlignment = HorizontalAlignmentType.Left;
                const run = para.addTextPart(text);
                run.font.fontName = 'Helvetica CE 35 Thin';
                run.font.fontSize = 16;
            }
        }
    
        // Fetch and add the picture.
        const cycleLogo: Uint8Array = await fetchBytes(IMAGE_URL1);
        slide3.shapes.addPicture({
            data: cycleLogo,
            name: 'TabletPicture',
            bounds: {
                x: 0.81 * PT,
                y: 1.96 * PT,
                width: 6.63 * PT,
                height: 4.43 * PT
            }
        });
    
        // =====================================================================
        // SLIDE 4: Two Content layout — table with header + data rows
        // =====================================================================
        const slide4 = presentation.slides.add({ layout: SlideLayoutType.TwoContent });
    
        const titleBox4 = slide4.shapes.addTextBox({
            bounds: {
                x: 0.77 * PT,
                y: 0.32 * PT,
                width: 7.96 * PT,
                height: 0.99 * PT
            },
            name: 'Title'
        });
        const titleRun4 = titleBox4.textBody.addParagraph().addTextPart('Slide with Table');
        if (titleRun4) {
            titleRun4.font.fontName = 'Helvetica CE 35 Thin';
            titleRun4.font.fontSize = 40;
        }
    
        // Add a 6x6 table.
        const table = slide4.addTable({
            rows: 6,
            columns: 6,
            xfrm: {
                x: 0.81 * PT,
                y: 1.54 * PT,
                width: 11.43 * PT,
                height: 3.8 * PT
            },
            name: 'Table 1',
            rowHeights: [0.85, 0.42, 0.85, 0.85, 0.85, 0.85].map((h) => h * PT)
        });
    
        const TABLE_DATA: string[][] = [
            ['1', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
            ['2', "Cooperativa de Quesos 'Las Cabras", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
            ['3', 'Mayumi', 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
            ['4', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
            ['5', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK']
        ];
        const HEADER: string[] = ['ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'];
    
        const put = (row: number, col: number, text: string, bold?: boolean): void => {
            const cell = table.getCell(row, col);
            cell.setDirectCellProperties({ anchor: 'ctr' }); // vertical center
            const cellBody = cell.textBody;
            if (cellBody) {
                const para = cellBody.paragraphs.length > 0 ? cellBody.paragraphs[0] : cellBody.addParagraph();
                para.horizontalAlignment = HorizontalAlignmentType.Center;
                const run = para.addTextPart(text);
                run.font.bold = bold === true;
            }
        };
    
        for (let c = 0; c < 6; c++) {
            put(0, c, HEADER[c], true); // bold header row
        }
        for (let r = 0; r < 5; r++) {
            for (let c = 0; c < 6; c++) {
                put(r + 1, c, TABLE_DATA[r][c]); // data rows
            }
        }
    
        // =====================================================================
        // Save & Download
        // =====================================================================
        await presentation.save('Slide.pptx');
}
