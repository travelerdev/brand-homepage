import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import reactPlugin from "eslint-plugin-react";
import hooksPlugin from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

const config = tseslint.config(
  ...tseslint.configs.recommended,
  {
    ignores: [
      "*.config.js",
      "*.config.mjs",
      "dist/",
      "node_modules/*",
      "public/*"
    ]
  },
  {
    plugins: {
      react: reactPlugin,
      "react-hooks": hooksPlugin
    },
    settings: {
      react: {
        version: "detect"
      }
    }
  },
  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx}"],
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    rules: {
      ...reactPlugin.configs.recommended.rules,
      ...hooksPlugin.configs.recommended.rules,
      "react/react-in-jsx-scope": "off"
    }
  },
  eslintPluginPrettierRecommended
);

export default config;
