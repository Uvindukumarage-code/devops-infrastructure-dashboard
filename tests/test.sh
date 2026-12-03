#!/bin/bash

# Exit immediately if any command exits with a non-zero status
set -e

echo "=========================================="
echo "Running InfraWatch Automated Smoke Tests"
echo "=========================================="

# 1. Verify required application files exist
REQUIRED_FILES=("app/index.html" "app/style.css" "app/script.js")

for file in "${REQUIRED_FILES[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ FAIL: Missing required file -> $file"
        exit 1
    fi
    echo "✅ PASS: Found $file"
done

# 2. Verify index.html links to CSS and JS properly
if ! grep -q 'href="style.css"' app/index.html; then
    echo "❌ FAIL: index.html is missing stylesheet link (style.css)"
    exit 1
fi
echo "✅ PASS: Stylesheet linked in index.html"

if ! grep -q 'src="script.js"' app/index.html; then
    echo "❌ FAIL: index.html is missing script tag (script.js)"
    exit 1
fi
echo "✅ PASS: JavaScript linked in index.html"

# 3. Verify critical DOM containers exist for JavaScript injection
REQUIRED_IDS=("total-servers" "server-table-body" "service-list" "activity-logs")

for id in "${REQUIRED_IDS[@]}"; do
    if ! grep -q "id=\"$id\"" app/index.html; then
        echo "❌ FAIL: index.html is missing required element id='$id'"
        exit 1
    fi
    echo "✅ PASS: Found DOM hook id='$id'"
done

# 4. Validate JavaScript syntax (if Node.js is installed)
if command -v node >/dev/null 2>&1; then
    node --check app/script.js
    echo "✅ PASS: script.js syntax is valid"
else
    echo "⚠️ SKIP: Node.js not installed locally (will run in GitHub Actions)"
fi

echo "=========================================="
echo "🎉 ALL TESTS PASSED!"
echo "=========================================="
exit 0