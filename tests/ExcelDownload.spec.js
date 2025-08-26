// *****************************APP *******************************************
const { randomInt } = require('crypto');
const ExcelJs = require('exceljs');
const { write } = require('fs');
const { test, expect } = require('@playwright/test');
var replaceNum = randomInt(999);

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

test('Upload download excel validation', async ({page}) => {
    const textSearch =  "Mango";
    const updatedvalue ='35';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html", {
            timeout: 60000,
            waitUntil: 'networkidle'
        });
    // Wait for the download to start and save the file
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    const download = await downloadPromise;
    
    // Save the file to the Downloads directory
    const path = "C:/Users/TEMP.LAPTOP-0PKHKVR9/Downloads/download.xlsx";
    await download.saveAs(path);
    
    // Wait a moment to ensure file is saved
    await page.waitForTimeout(3000);
    
    // Now process the Excel file
    await writeExcel("Mango", replaceNum, path);
    
   
    // Upload the modified file
    await page.locator("#fileinput").click();
    
    await page.locator("#fileinput").setInputFiles(path);
   
     await page.waitForTimeout(2000);

    // assertions
    const textlocator = page.getByText(textSearch);
    const desiredrow =  await page.getByRole('row').filter({ hasText: textlocator });
    await expect(desiredrow.locator("#cell-4-undefined")).toContainText(updatedvalue);
    console.log("Excel file updated and uploaded successfully with new value: " + updatedvalue);
     
}); 
