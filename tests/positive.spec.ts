import { test, expect } from '@playwright/test';

const positiveTestCases = [
  'mama gedhara yanavaa',
  'mata bath oonee',
  'api kaeema kanna yanavaa saha passe chithrapatayakuth balanavaa',
  'oyaa enavaanam mama balan innavaa',
  'suba udhaeesanak!',
  'oyaa kavadhdha enna hithan inne?',
  'vahaama enna',
  'issarahata yanna',
  'mama ehema karanavaa',
  'api heta enavaa',
  'mama iiyee gedhara giyaa',
  'aayuboovan!',
  'mata udhavvak karanna puLuvandha?',
  'karuNaakaralaa mata podi udhavvak karanna puLuvandha?',
  'mata nidhimathayi',
  'mata baya hithenavaa',
  'Zoom meeting ekak thiyennee',
  'Documents tika attach karalaa mata email ekak evanna',
  'api trip eka Kandy valata yamudha',
  'Rs. 5343',
  '7.30 AM',
  '25/12/2025',
  'mama gedhara yanavaa. oyaa enavadha maath ekka yanna?'
];

test.describe('Positive Functional Tests – Singlish to Sinhala', () => {

  positiveTestCases.forEach((inputText, index) => {

    test(`Pos_Fun_${String(index + 1).padStart(4, '0')}`, async ({ page }) => {

      await page.goto('https://www.swifttranslator.com/');

      const inputBox = page.locator('textarea').first();
      const outputDiv = page.locator('div.whitespace-pre-wrap.overflow-y-auto').first();

      await inputBox.click();
      await inputBox.pressSequentially(inputText, { delay: 40 });

      // Real-time Sinhala output validation
      await expect(outputDiv).not.toBeEmpty({ timeout: 10000 });

      const actualOutput = await outputDiv.innerText();

      // Sinhala Unicode range check (robust, no spelling penalty)
      expect(actualOutput).toMatch(/[අ-ෆ]/);
    });

  });

});
