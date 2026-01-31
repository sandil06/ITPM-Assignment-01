import { test, expect, Page } from '@playwright/test';

test.describe('Singlish to Sinhala Conversion Tests', () => {

  // -------------------------------------------------------------------------
  // STEP 1: DEFINE YOUR TEST CASES
  // -------------------------------------------------------------------------
  const testCases = [

    // --- POSITIVE SCENARIO ---
    {
      id: 'Pos_Fun_0001',
      input: 'mama yanavaa',
      expected: 'මම යනවා',
      description: 'Simple Subject Pronoun'
    },

     {
      id: 'Pos_Fun_0002',
      input: 'mata dhenna.',
      expected: 'මට දෙන්න.',
      description: 'Basic Request'
    },

    {
      id: 'Pos_Fun_0003',
      input: 'eyaa giyaa.',
      expected: 'එයා ගියා.',
      description: 'Past Tense Singular'
    },

    {
      id: 'Pos_Fun_0004',
      input: 'oyaata kohomadha?',
      expected: 'ඔයාට කොහොමද?',
      description: 'Interrogative Greeting'
    },

    {
      id: 'Pos_Fun_0005',
      input: 'mata bath oonee.',
      expected: 'මට බත් ඕනේ.',
      description: 'Common Food Item'
    },

    {
      id: 'Pos_Fun_0006',
      input: 'vaessa nisaa mama aavee naee.',
      expected: 'වැස්ස නිසා මම ආවේ නෑ.',
      description: 'Complex Sentence Cause'
    },

    {
      id: 'Pos_Fun_0007',
      input: 'mama heta enavaa.',
      expected: 'මම හෙට එනවා.',
      description: 'Future Tense Action'
    },

    {
      id: 'Pos_Fun_0008',
      input: 'karuNaakaralaa enna.',
      expected: 'කරුණාකරලා එන්න.',
      description: 'Polite Request'
    },

    {
      id: 'Pos_Fun_0009',
      input: 'karuNaakaralaa mata podi udhavvak karanna puLuvandha?',
      expected: 'කරුණාකරලා මට පොඩි උදව්වක් කරන්න පුළුවන්ද?',
      description: 'Polite request phrasing'
    },

    {
      id: 'Pos_Fun_0010',
      input: 'mama dhannee naehae.',
      expected: 'මම දන්නේ නැහැ.',
      description: 'Negative Form'
    },

    {
      id: 'Pos_Fun_0011',
      input: 'kaeema kanna.',
      expected: 'කෑම කන්න.',
      description: 'Multi-word Expression'
    },

    {
      id: 'Pos_Fun_0012',
      input: 'api yamu saha eyaa eyi.',
      expected: 'අපි යමු සහ එයා එයි.',
      description: 'Simple Compound Sentence'
    },

    {
      id: 'Pos_Fun_0013',
      input: 'Colombo yanna oonee.',
      expected: 'Colombo යන්න ඕනේ.',
      description: 'Place Name Preservation'
    },

    {
      id: 'Pos_Fun_0014',
      input: 'oyaalaa enavadha?',
      expected: 'ඔයාලා එනවද?',
      description: 'Plural Pronoun Variation'
    },

    {
      id: 'Pos_Fun_0015',
      input: 'Rs. 5000 dhenna.',
      expected: 'Rs. 5000 දෙන්න.',
      description: 'Currency and numeric formatting'
    },

    {
      id: 'Pos_Fun_0016',
      input: 'Meeka Rs.5343',
      expected: 'මේක Rs.5343',
      description: 'Currency and numeric formatting'
    },

    {
      id: 'Pos_Fun_0017',
      input: 'dhaen velaava 7.30 AM',
      expected: 'දැන් වෙලාව 7.30 AM',
      description: 'Time format conversion'
    },

    {
      id: 'Pos_Fun_0018',
      input: 'dhesaembar 25 enna.',
      expected: 'දෙසැම්බර් 25 එන්න.',
      description: 'Date Format Handling'
    },

    {
      id: 'Pos_Fun_0019',
      input: 'adha vaessa nisaa mama aavee naee.',
      expected: 'අද වැස්ස නිසා මම ආවේ නෑ.',
      description: 'Plural Pronoun Variation'
    },

    {
      id: 'Pos_Fun_0020',
      input: 'mama iiyee gedhara giyaa. api naetum panthi giyaa. adha mama dhaen vaeda karanavaa. oyaa heta enavaadha? api trip eka Kandy valata yamudha? Teams meeting ekee link eka WhatsApp karanna puLuvandha. Documents tika attach karalaa mata email ekak evanna. karuNaakara eeka dhenna. mama balan innavaa.',
      expected: 'මම ඊයේ ගෙදර ගියා. අපි නැටුම් පන්ති ගියා. අද මම දැන් වැඩ කරනවා. ඔයා හෙට එනවාද? අපි trip එක Kandy වලට යමුද? Teams meeting එකේ link එක WhatsApp කරන්න පුළුවන්ද. Documents ටික attach කරලා මට email එකක් එවන්න. කරුණාකර ඒක දෙන්න. මම බලන් ඉන්නවා.',
      description: 'Multi-sentence daily conversation'
    },

    {
      id: 'Pos_Fun_0021',
      input: 'eyaa giyee naehae.',
      expected: 'එයා ගියේ නැහැ.',
      description: 'Simple Past Negative'
    },

    {
      id: 'Pos_Fun_0022',
      input: 'karuNaakaralaa magee lipinaya eyaata yavanna saha eeka dhenna.',
      expected: 'කරුණාකරලා මගේ ලිපිනය එයාට යවන්න සහ ඒක දෙන්න.',
      description: 'Request involving multiple actions'
    },

    {
      id: 'Pos_Fun_0023',
      input: 'oyaa dhesaembar 25 gedharadha',
      expected: 'ඔයා දෙසැම්බර් 25 ගෙදරද',
      description: 'Conversion of a specific date (Month and Number)'
    },

    {
      id: 'Pos_Fun_0024',
      input: '10 kg dhenna.',
      expected: '10 kg දෙන්න.',
      description: 'Unit of Measurement'
    },

    // --- NEGATIVE SCENARIO (Robustness Test) ---
    {
      id: 'Neg_Fun_0001',
      input: 'mamagedharayanavaamachan',
      expected: 'මම පන්සල් යනවා',
      description: 'Stress Test: Joined words with slang'
    },

    {
      id: 'Neg_Fun_0002',
      input: 'vessai nisaa api gedhara inne',
      expected: 'වැස්ස නිසා අපි ගෙදර ඉන්නේ',
      description: 'Incorrect handling of causal connector'
    },

    {
      id: 'Neg_Fun_0003',
      input: 'ammagethaththaagepothatikaekathukala',
      expected: 'අම්මගේ තත්තගේ පොත්ටික එකතු කළා',
      description: 'Stress test - Long string without punctuation'
    },

    {
      id: 'Neg_Fun_0004',
      input: 'oya adha mokadha karanne $$$',
      expected: 'ඔයා අද මොකද කරන්නේ $$$',
      description: 'Robustness check for unsupported special symbols'
    },

    {
      id: 'Neg_Fun_0005',
      input: 'link eka https://www.google.com/search?q=google.com valata yanne',
      expected: 'link එක https://www.google.com/search?q=google.com වලට යන්නේ',
      description: 'Corruption of technical English URLs'
    },

    {
      id: 'Neg_Fun_0006',
      input: 'mang gawa thiyenavaa',
      expected: 'මං ගාව තියෙනවා',
      description: 'Phonetic ambiguity between "n" and "ng" sounds'
    },

    {
      id: 'Neg_Fun_0007',
      input: 'MaMa GeDhArA YaNaVaa',
      expected: 'මම ගෙදර යනවා',
      description: 'Fail on mixed case phonetic input'
    },

    {
      id: 'Neg_Fun_0008',
      input: 'naeae mata baeae',
      expected: 'නැහැ මට බැහැ',
      description: 'Ambiguity in double vowel mapping'
    },

    {
      id: 'Neg_Fun_0009',
      input: 'mama ???innavaa',
      expected: 'මම ???ඉන්නවා',
      description: 'Handling of excessive punctuation within a sentence'
    },

    {
      id: 'Neg_Fun_0010',
      input: 'adhapaayanavaa',
      expected: 'අද පායනවා ',
      description: 'Stress test - Missing spaces in weather-related phrase'
    },

    
  ];
  // -------------------------------------------------------------------------
  // STEP 2: FUNCTIONAL TEST AUTOMATION LOGIC
  // -------------------------------------------------------------------------
  for (const data of testCases) {
    test(`${data.id}: ${data.description}`, async ({ page }: { page: Page }) => {

      // 1. Open the website
      await page.goto('https://www.swifttranslator.com/');

      // 2. Type the Singlish input
      await page
        .getByPlaceholder('Input Your Singlish Text Here.')
        .fill(data.input);

      // 3. Wait for the translation to appear
      await page.waitForTimeout(3000);

      // 4. Capture actual output
      const outputLocator = page.locator('div.bg-slate-50').first();
      const actualOutput = await outputLocator.innerText();

      // 5. Log result
      console.log('---------------------------------------------------');
      console.log(`[${data.id}] Input:    "${data.input}"`);
      console.log(`           Expected: "${data.expected}"`);
      console.log(`           Actual:   "${actualOutput.trim()}"`);
      console.log('---------------------------------------------------');

      // 6. Verify
      expect(actualOutput.trim()).toBe(data.expected);
    });
  }

 // -------------------------------------------------------------------------
// NEGATIVE UI TEST SCENARIO
// TC ID: Neg_UI_0001
// Description: UI breaks with unsupported font
// -------------------------------------------------------------------------
test(
  'Neg_UI_0001: Verify UI behavior with unsupported font input',
  async ({ page }: { page: Page }) => {

    await page.goto('https://www.swifttranslator.com/');

    // Negative test input (unsupported font)
    const inputText = 'ayiyoo';

    await page
      .getByPlaceholder('Input Your Singlish Text Here.')
      .fill(inputText);

    await page.waitForTimeout(1000);

    const actualOutput = await page
      .locator('div.bg-slate-50')
      .first()
      .innerText();

    // ❌ Negative assertion:
    // Output should NOT be a valid Sinhala translation
    expect(actualOutput).not.toContain('අයියෝ');
  }
  );

}
);

