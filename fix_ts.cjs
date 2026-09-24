const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

function fixImport(filePath, toReplace, replacement) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(toReplace, replacement);
    fs.writeFileSync(filePath, content);
  }
}

// 1. LanguageSelector
let lsPath = path.join(srcDir, 'components', 'LanguageSelector.tsx');
if (fs.existsSync(lsPath)) {
  let content = fs.readFileSync(lsPath, 'utf8');
  content = content.replace(/import React from 'react';\n/, '');
  content = content.replace(/import { languages, LanguageCode }/, 'import { languages, type LanguageCode }');
  fs.writeFileSync(lsPath, content);
}

// 2. Navbar
let nbPath = path.join(srcDir, 'components', 'Navbar.tsx');
if (fs.existsSync(nbPath)) {
  let content = fs.readFileSync(nbPath, 'utf8');
  content = content.replace(/import React from 'react';\n/, '');
  fs.writeFileSync(nbPath, content);
}

// 3. VoiceInput
let viPath = path.join(srcDir, 'components', 'VoiceInput.tsx');
if (fs.existsSync(viPath)) {
  let content = fs.readFileSync(viPath, 'utf8');
  content = content.replace(/import { useLanguage } from '\.\.\/contexts\/LanguageContext';\nimport { useLanguage } from '\.\.\/contexts\/LanguageContext';\n/, "import { useLanguage } from '../contexts/LanguageContext';\n");
  fs.writeFileSync(viPath, content);
}

// 4. AccessibilityContext
let acPath = path.join(srcDir, 'contexts', 'AccessibilityContext.tsx');
if (fs.existsSync(acPath)) {
  let content = fs.readFileSync(acPath, 'utf8');
  content = content.replace(/import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';/, "import { createContext, useContext, useState, type ReactNode, useEffect } from 'react';");
  fs.writeFileSync(acPath, content);
}

// 5. LanguageContext
let lcPath = path.join(srcDir, 'contexts', 'LanguageContext.tsx');
if (fs.existsSync(lcPath)) {
  let content = fs.readFileSync(lcPath, 'utf8');
  content = content.replace(/import React, { createContext, useContext, useState, ReactNode } from 'react';/, "import { createContext, useContext, useState, type ReactNode } from 'react';");
  content = content.replace(/import { LanguageCode } from '\.\.\/i18n\/languages';/, "import type { LanguageCode } from '../i18n/languages';");
  fs.writeFileSync(lcPath, content);
}

// 7. History
let histPath = path.join(srcDir, 'pages', 'History.tsx');
if (fs.existsSync(histPath)) {
  let content = fs.readFileSync(histPath, 'utf8');
  content = content.replace(/import React, { useEffect, useState } from 'react';/, "import { useEffect, useState } from 'react';");
  content = content.replace(/import { Incident } from '\.\.\/types';/, "import type { Incident } from '../types';");
  content = content.replace(/await incidentApi\.getIncidents\(\);/, "await incidentApi.getUserIncidents();");
  content = content.replace(/\{incident\.description\}/, "{incident.rawDescription}");
  content = content.replace(/<span>Priority: \{incident\.priority\}<\/span>/, "");
  fs.writeFileSync(histPath, content);
}

// Let's manually replace the react components for the pages where regex failed
function replaceFunctionBody(filePath, compName) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // For Landing, IncidentDispatch, Login, AuthSuccess
    if (compName === 'Landing') {
      content = content.replace(/import Navbar from '\.\.\/components\/Navbar';\nimport { useLanguage } from '\.\.\/contexts\/LanguageContext';\nimport Navbar from '\.\.\/components\/Navbar';\nimport { useLanguage } from '\.\.\/contexts\/LanguageContext';\n/, "import Navbar from '../components/Navbar';\nimport { useLanguage } from '../contexts/LanguageContext';\n");
    }
    fs.writeFileSync(filePath, content);
  }
}

console.log("Fixes applied");
