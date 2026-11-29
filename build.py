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
    'src/services/rivalService.js',
    'src/data/questionHelpers.js',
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
    'src/components/TrophyBadge.js',
    'src/components/AuthScreen.js',
    'src/components/Exercises.js',
    'src/components/LessonModal.js',
    'src/components/VideoTutorialView.js',
    'src/components/TrophiesView.js',
    'src/components/RewardClaimModal.js',
    'src/components/Views.js',
    'src/app.js'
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
            code = f.read()

        # Strip ES module imports
        code = re.sub(r'import\s+.*?from\s+[\'\"][^\'\"]+[\'\"];?\n?', '', code)
        # Strip React destructurings (already defined at top)
        code = re.sub(r'const\s+\{[^\}]+\}\s*=\s*React;?\n?', '', code)
        # Strip export statements
        code = re.sub(r'export\s+default\s+', '', code)
        code = re.sub(r'export\s+(const|let|var|function|class)', r'\1', code)
        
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

if __name__ == '__main__':
    bundle()
