"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../pdf/config");
var config_2 = require("../excel/config");
var config_3 = require("../word/config");
var config_4 = require("../powerpoint/config");
exports.samplesList = [
    {
        'name': 'PDF', 'category': 'Document Processing Library', 'type': 'update', 'order': '01', 'path': 'pdf', 'samples': config_1.PdfSampleOrder, 'ftName': 'pdf'
    },
    {
        'name': 'EXCEL', 'category': 'Document Processing Library', 'type': 'new', 'order': '02', 'path': 'excel', 'samples': config_2.ExcelSampleOrder, 'ftName': 'excel'
    },
    {
        'name': 'WORD', 'category': 'Document Processing Library', 'type': 'new', 'order': '03', 'path': 'word', 'samples': config_3.WordSampleOrder, 'ftName': 'word'
    },
    {
        'name': 'POWERPOINT', 'category': 'Document Processing Library', 'type': 'new', 'order': '04', 'path': 'powerpoint', 'samples': config_4.PowerPointSampleOrder, 'ftName': 'powerpoint'
    }
];
