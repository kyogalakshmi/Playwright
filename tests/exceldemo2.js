const { randomInt } = require('crypto');
const ExcelJs = require('exceljs');
async function excelTest()
{
const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile("D:/Playwright/Excelfiles/Inputsheet.xlsx");
 const worksheet = workbook.getWorksheet('Sheet1');
await worksheet.eachRow( (row,rowNumber) => { //outer for loop

     row.eachCell( (cell, colNumber) => {  // inner for loop

       // console.log(cell.value); // print cell value
       if(cell.value === "Oranges" ||  cell.value === "Banana") {
       
        console.log(rowNumber + " " + colNumber + " "); // print cell value
        const cells = worksheet.getCell(rowNumber, colNumber+4);  
        cells.value = "Ordered "+randomInt(100)+" items";
        workbook.xlsx.writeFile("D:/Playwright/Excelfiles/Inputsheet.xlsx").then(function() {
            console.log("File updated successfully");
        }).catch(function(error) {
            console.error("Error writing file: ", error);
        });
    }
    })
})
}
excelTest(); // call the above function to execute the code