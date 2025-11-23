const TRANSLATE_API_URL = 'https://libretranslate.com/translate';

export const translateText = async (text, sourceLang, targetLang) => {
  try {
    const response = await fetch(TRANSLATE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text',
      }),
    });

    if (!response.ok) {
      throw new Error('Translation failed');
    }

    const data = await response.json();
    return data.translatedText;
  } catch (error) {
    console.error('Error translating text:', error);
    throw error;
  }
};

export const translateToArabic = async (text) => {
  return await translateText(text, 'en', 'ar');
};

export const translateToEnglish = async (text) => {
  return await translateText(text, 'ar', 'en');
};

