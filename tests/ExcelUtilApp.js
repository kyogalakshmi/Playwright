const { randomInt } = require('crypto');
const ExcelJs = require('exceljs');
const { write } = require('fs');
const { test, expect } = require('@playwright/test');
var replaceNum = randomInt(100);

async function writeExcel(searchText, replacetext, filepath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filepath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet,searchText);

    const cell = worksheet.getCell(output.row, output.col);
    cell.value = replacetext;
    await workbook.xlsx.writeFile(filepath);
}   

async function readExcel(worksheet, searchText) {
    let output = {
        row: -1,
        col: -1
    };

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if(cell.value === searchText) {
                output.row = rowNumber;
                //output.col = colNumber+4;
                output.col = colNumber+2;
            }
        });
    });
    return output;
}

writeExcel("Papaya", "Ordered " + text + " items", "D:/Playwright/Excelfiles/Inputsheet.xlsx");


