#!/usr/bin/env python3
"""
DuoMath Build Script:
Bundles modular ES files from `src/` into a single standalone `dist/bundle.jsx`
which is executed instantly by Babel Standalone in the browser.
No Node.js or npm required.
"""
import os
import re

import json

SRC_FILES = [
    'src/types.js',
    'src/data/trophyCatalog.js',
    'src/services/audioService.js',
    'src/services/backendService.js',
    'src/services/lessonService.js',
    'src/services/glossaryQuizService.js',
    'src/services/rivalService.js',
    'src/services/worldService.js',
    'src/services/schoolService.js',
    'src/data/questionHelpers.js',
    'src/data/catalog.js',
    'src/data/schoolSubjects.js',
    'src/data/promptEnglish.js',
    'src/data/english/enHelpers.js',
    'src/data/english/units12.js',
    'src/data/english/units35.js',
    'src/data/english/units68.js',
    'src/data/english/units910.js',
    'src/data/english/englishRegistry.js',
    'src/data/biology/bioHelpers.js',
    'src/data/biology/bioUnits12.js',
    'src/data/biology/bioUnits34.js',
    'src/data/biology/bioUnits56.js',
    'src/data/biology/bioRegistry.js',
    'src/data/satvocab/satVocabSets.js',
    'src/data/satvocab/satVocabRegistry.js',
    'src/data/satmath/satMathUnits.js',
    'src/data/testBank.js',
    'src/data/grade9Tests.js',
    'src/data/testSets.js',
    'src/data/unit1.js',
    'src/data/unit2.js',
    'src/data/unit3.js',
    'src/data/unit4.js',
    'src/data/unit5.js',
    'src/data/unit6.js',
    'src/data/unit7.js',
    'src/data/unitsRegistry.js',
    'src/data/videoLessons.js',
    'src/components/SafeMath.js',
    'src/components/UI.js',
    'src/components/TheoryModal.js',
    'src/components/TrophyBadge.js',
    'src/components/AuthScreen.js',
    'src/components/Exercises.js',
    'src/components/LessonModal.js',
    'src/components/VideoTutorialView.js',
    'src/components/TrophiesView.js',
    'src/components/RewardClaimModal.js',
    'src/components/SchoolView.js',
    'src/components/SettingsView.js',
    'src/components/Views.js',
    'src/app.js'
]

WORLD2_FILES = [
    'src/types.js',
    'src/data/questionHelpers.js',
    'src/data/world2/unit8.js',
    'src/data/world2/unit9.js',
    'src/data/world2/unit10.js',
    'src/data/world2/unit11.js',
    'src/data/world2/unit12.js',
    'src/data/world2/world2Registry.js'
]

PRO30_FILES = [
    'src/types.js',
    'src/data/questionHelpers.js',
    'src/data/pro30.js'
]

def load_dotenv(path='.env'):
    env = {}
    if not os.path.exists(path):
        return env
    with open(path, 'r', encoding='utf-8') as f:
        for raw_line in f:
            line = raw_line.strip()
            if not line or line.startswith('#') or '=' not in line:
                continue
            key, val = line.split('=', 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key:
                env[key] = val
    return env

def write_env_bundle():
    file_env = load_dotenv('.env')
    def pick(*names):
        for n in names:
            v = os.environ.get(n) or file_env.get(n)
            if v and v.strip():
                return v.strip()
        return ''

    payload = {
        'SUPABASE_URL': pick('SUPABASE_URL', 'VITE_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL'),
        'SUPABASE_ANON_KEY': pick('SUPABASE_ANON_KEY', 'VITE_SUPABASE_ANON_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY')
    }
    os.makedirs('dist', exist_ok=True)
    with open('dist/env.js', 'w', encoding='utf-8') as f:
        f.write(f"window.__ENV__ = {json.dumps(payload, ensure_ascii=False)};\n")
    print("Successfully generated dist/env.js")

def strip_es_module_syntax(code):
    code = re.sub(r'import\s+.*?from\s+[\'\"][^\'\"]+[\'\"];?\n?', '', code)
    code = re.sub(r'const\s+\{[^\}]+\}\s*=\s*React;?\n?', '', code)
    code = re.sub(r'export\s+default\s+', '', code)
    code = re.sub(r'export\s+(const|let|var|function|class)', r'\1', code)
    return code

def build_lazy_bundle(files, out_path, global_var, export_var, label):
    parts = [
        '// ==========================================',
        f'// DuoMath {label} Lazy-Loaded Data Bundle',
        '// Generated automatically by build.py',
        '// ==========================================',
        '(function () {',
        "  'use strict';"
    ]
    for rel_path in files:
        if not os.path.exists(rel_path):
            print(f"Warning: {label} file not found: {rel_path}")
            continue
        with open(rel_path, 'r', encoding='utf-8') as f:
            code = strip_es_module_syntax(f.read())
        parts.append(f'\n// --- {rel_path} ---\n' + code)

    parts.append(f'''
  if (typeof window !== 'undefined') {{
    window.{global_var} = {export_var};
  }}
}})();
''')
    os.makedirs('dist', exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(parts))
    print(f"Successfully generated {out_path} ({os.path.getsize(out_path):,} bytes)")

def build_world2_bundle():
    build_lazy_bundle(WORLD2_FILES, 'dist/world2.js', '__DUOMATH_WORLD2_UNITS__', 'world2Units', 'World 2')

def build_pro30_bundle():
    build_lazy_bundle(PRO30_FILES, 'dist/pro30.js', '__DUOMATH_PRO30_UNITS__', 'pro30Units', 'Pro 30')

def bundle():
    combined = [
        '// ==========================================',
        '// DuoMath Application Standalone Bundle',
        '// Generated automatically by build.py',
        '// ==========================================',
        'const { useState, useEffect, useRef, Component, useMemo, useCallback } = React;'
    ]

    for rel_path in SRC_FILES:
        if not os.path.exists(rel_path):
            print(f"Warning: File not found: {rel_path}")
            continue
        with open(rel_path, 'r', encoding='utf-8') as f:
            code = strip_es_module_syntax(f.read())
        
        combined.append(f'\n// ==========================================\n// Module: {rel_path}\n// ==========================================\n' + code)

    # Mount app code
    combined.append('''
// Mount React Root
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(<App />);
}
''')

    write_env_bundle()
    os.makedirs('dist', exist_ok=True)
    out_path = 'dist/bundle.jsx'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(combined))
    
    print(f"Successfully generated {out_path} ({os.path.getsize(out_path):,} bytes)")
    build_world2_bundle()
    build_pro30_bundle()

if __name__ == '__main__':
    bundle()
