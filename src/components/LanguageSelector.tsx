import { useLanguage } from '../contexts/LanguageContext';
import { languages, type LanguageCode } from '../i18n/languages';

const LanguageSelector = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value as LanguageCode)}
      className="bg-gray-800 text-white rounded p-2 text-sm border border-gray-600 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
      aria-label="Select Language"
    >
      {languages.map((lang) => (
        <option key={lang.code} value={lang.code}>
          {lang.nativeName}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
