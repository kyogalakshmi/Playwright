const ExcelJs = require('exceljs');
const workbook = new ExcelJs.Workbook();
workbook.xlsx.readFile("D:/Playwright/Excelfiles/Inputsheet.xlsx").then(function()
{
const worksheet = workbook.getWorksheet('Sheet1');
worksheet.eachRow( (row,rowNumber) => { //outer for loop

    row.eachCell( (cell, colNumber) => {  // inner for loop

        console.log(cell.value); // print cell value
       
    })
})
})