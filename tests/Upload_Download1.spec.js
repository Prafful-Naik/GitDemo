const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test')

async function writeExcel(searchtext,replaceText,change,filepath){

const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filepath);
const worksheet = workbook.getWorksheet('Sheet1');

for(let i=0;i<searchtext.length; i++){
const outputs = await readExcel(worksheet,searchtext[i]);
outputs.forEach(output =>{
const cell = worksheet.getCell(output.row, output.column+change.changecolumn);
cell.value = replaceText[i];
})
}
await workbook.xlsx.writeFile(filepath);
}

async function readExcel(worksheet, searchtext)
{
    let output=[];
    worksheet.eachRow((row, rowNumber) =>
    {
    row.eachCell((cell, colNumber) =>
    {
        if(cell.value === searchtext)
        {
            output.push({row: rowNumber, column: colNumber});
        }
    })
})
return output;
}


test('Upload and download test', async ({page})=>{
    const searchtext=["Mango","Apple","Banana"];
    const replaceText=['114','215','220'];
    await page.goto('https://rahulshettyacademy.com/upload-download-test/');
    const downloadPromise=page.waitForEvent('download');
    const button =page.getByRole('button',{name: 'Download'});
    await button.scrollIntoViewIfNeeded();
    await button.click();
    const download = await downloadPromise;
    const filePath = "C:/Users/admin/Downloads/download.xlsx";
    await download.saveAs(filePath);
    await writeExcel(searchtext,replaceText,{changerow:0, changecolumn:2},filePath);
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);
    const textlocator = page.getByText(searchtext);
    const desiredtext =page.getByRole('row').filter({has: textlocator });
    expect(await desiredtext.locator('#cell-4-undefined')).toContainText(replaceText);


})
