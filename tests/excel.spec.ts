import { test } from '@playwright/test';
import * as XLSX from 'xlsx';
import path from 'path';

const userDataFile = path.join(__dirname, '../data/UserData.xlsx');

interface UserData {
  Email: String;
  password: String;
}

test('Login to Conduit app', async ({ page }) => {
  // read .xlsx file from data folder and convert xlsx to Json
  const workbook = XLSX.readFile(userDataFile);
  const worksheet = workbook.Sheets['Sheet1'];
  const xlsToJson = XLSX.utils.sheet_to_json<UserData>(worksheet);

  // Perform authentication steps. Replace these actions with your own.
  await page.goto('https://conduit.bondaracademy.com/login');
  await page.getByRole('textbox', { name: 'Email' }).fill(`${xlsToJson[0].Email}`);
  await page.getByRole('textbox', { name: 'Password' }).fill(`${xlsToJson[0].password}`);
  await page.getByRole('button', { name: 'Sign in' }).click();
  // End of authentication steps.

  //await page.context().storageState({ path: authFile });
});
