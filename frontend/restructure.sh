#!/bin/bash
cd /Users/kunaludhani/GridGuard/frontend

# Create new directory structure
mkdir -p public/assets
mkdir -p src/app
mkdir -p src/features/dashboard/components
mkdir -p src/features/alerts/components
mkdir -p src/features/transformers/components
mkdir -p src/components/ui
mkdir -p src/components/layout
mkdir -p src/services
mkdir -p src/store
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/constants
mkdir -p src/styles
mkdir -p data
mkdir -p database

# Move components
if [ -d "src/components/dashboard" ]; then
  mv src/components/dashboard/* src/features/dashboard/components/ 2>/dev/null || true
  rm -rf src/components/dashboard
fi

if [ -f "src/styles/index.css" ]; then
  mv src/styles/index.css src/styles/global.css
fi

# Create placeholders for asked files
touch src/app/routes.jsx
touch src/app/providers.jsx

touch src/features/dashboard/Dashboard.jsx
touch src/features/dashboard/dashboard.service.js

touch src/features/alerts/Alerts.jsx
touch src/features/alerts/alert.service.js

touch src/features/transformers/Transformer.jsx
touch src/features/transformers/transformer.service.js

touch src/components/layout/Layout.jsx

touch src/services/apiClient.js
touch src/services/mockApiService.js

touch src/store/index.js

touch README.md

# Clean up empty old dirs
rmdir src/pages 2>/dev/null || true
rmdir src/layouts 2>/dev/null || true
rmdir src/components/charts 2>/dev/null || true

echo "Done restructuring"
