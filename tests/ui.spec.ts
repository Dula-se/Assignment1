import { test, expect } from '@playwright/test';

test.describe('UI Tests – Singlish to Sinhala Translator', () => {

  test('Pos_UI_0001 – Real-time UI update for simple input', async ({ page }) => {

    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('textarea').first();
    const outputDiv = page.locator('div.whitespace-pre-wrap.overflow-y-auto').first();

    // Positive UI input
    await inputBox.pressSequentially('mama gedhara yanavaa', { delay: 30 });

    // UI should update in real time
    await expect(outputDiv).not.toBeEmpty({ timeout: 10000 });

    const outputText = await outputDiv.innerText();
    expect(outputText).toMatch(/[අ-ෆ]/);

    // Clear input and verify UI clears output
    await inputBox.fill('');
    await expect(outputDiv).toBeEmpty({ timeout: 5000 });
  });


  test('Neg_UI_0001 – UI stress with very long and complex input', async ({ page }) => {

    await page.goto('https://www.swifttranslator.com/');

    const inputBox = page.locator('textarea').first();
    const outputDiv = page.locator('div.whitespace-pre-wrap.overflow-y-auto').first();

    // Negative UI input (long paragraph)
    await inputBox.pressSequentially(
      'dhitvaa suLi kuNaatuva samaGa aethi vuu gQQvathura saha naayayaeem heethuven maarga sQQvarDhana aDhikaariya sathu maarga kotas 430k vinaashayata pathva aethi athara, ehi samastha dhiga pramaaNaya kiloomiitar 300k pamaNa vana bava pravaahana,mahaamaarga saha naagarika sQQvarDhana amaathYA bimal rathnaayaka saDHahan kaLeeya.',
      { delay: 15 }
    );

    // UI should still respond (not freeze or crash)
    await expect(outputDiv).not.toBeEmpty({ timeout: 15000 });

    const outputText = await outputDiv.innerText();

    // Output exists but UI quality issues are acceptable here
    expect(outputText).toMatch(/[අ-ෆ]/);
  });

});
