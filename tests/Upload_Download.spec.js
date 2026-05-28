const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test')

async function writeExcel(searchtext,replaceText,change,filepath){

const workbook = new ExcelJs.Workbook();
await workbook.xlsx.readFile(filepath);
const worksheet = workbook.getWorksheet('Sheet1');
const output = await readExcel(worksheet,searchtext);
const cell = worksheet.getCell(output.row, output.column+change.changecolumn);
cell.value = replaceText;
await workbook.xlsx.writeFile(filepath);
}

async function readExcel(worksheet, searchtext)
{
    let output={row:-1,column:-1};
    worksheet.eachRow((row, rowNumber) =>
    {
    row.eachCell((cell, colNumber) =>
    {
        if(cell.value === searchtext)
        {
            output.row=rowNumber;
            output.column=colNumber;
        }
    })
})
return output;
}


test('Upload and download test', async ({page})=>{
    const findtext="Mango";
    const Changevalue='114';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/');
    const downloadPromise=page.waitForEvent('download');
    const button =page.getByRole('button',{name: 'Download'});
    await button.scrollIntoViewIfNeeded();
    await button.click();
    const download = await downloadPromise;
    const filePath = "C:/Users/admin/Downloads/download.xlsx";
    await download.saveAs(filePath);
    await writeExcel(findtext,Changevalue,{changerow:0, changecolumn:2},filePath);
    await page.locator('#fileinput').click();
    await page.locator('#fileinput').setInputFiles(filePath);
    const textlocator = page.getByText(findtext);
    const desiredtext =await page.getByRole('row').filter({has: textlocator });
    expect(await desiredtext.locator('#cell-4-undefined')).toContainText(Changevalue);


})
