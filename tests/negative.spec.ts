import { test, expect } from '@playwright/test';

const negativeTestCases = [
  'mamagedharayanavaa',
  'matapaankannaoonee',
  'hetaapiyanavaa',
  'ela machan! supiri!!',
  'adoo vaedak baaragaththaanam eeka hariyata karapanko bQQ',
  'hari hari',
  'eka eka',
  'tika tika',
  'mama..??yanne??',
  'mata   raeeta kanna bath   oonee.'
];

test.describe('Negative Functional Tests – Singlish to Sinhala', () => {

  negativeTestCases.forEach((inputText, index) => {

    test(`Neg_Fun_${String(index + 1).padStart(4, '0')}`, async ({ page }) => {

      await page.goto('https://www.swifttranslator.com/');

      const inputBox = page.locator('textarea').first();
      const outputDiv = page.locator('div.whitespace-pre-wrap.overflow-y-auto').first();

      await inputBox.click();
      await inputBox.pressSequentially(inputText, { delay: 40 });

      // Output SHOULD appear, but quality is expected to be poor
      await expect(outputDiv).not.toBeEmpty({ timeout: 10000 });

      const actualOutput = await outputDiv.innerText();

      // Sinhala characters should exist
      expect(actualOutput).toMatch(/[අ-ෆ]/);

      // Negative validation: output should NOT look like a clean sentence
      expect(actualOutput).not.toMatch(/ ගෙදර | කන්න | යන්න | එන්න /);
    });

  });

});
