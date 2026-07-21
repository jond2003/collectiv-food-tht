#!/bin/bash
SCRIPT_PATH=$(dirname "$0")

if ! command node -v > /dev/null; then
  echo "Node.js is not installed."
  exit 1
fi
(cd "$SCRIPT_PATH/frontend" && npm install -g @angular/cli && npm install && ng serve --port 4200 --open) &
(cd "$SCRIPT_PATH/backend" && npm install && npm run build && npm start) &