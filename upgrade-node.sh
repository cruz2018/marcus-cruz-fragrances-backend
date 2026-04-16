#!/bin/bash
# upgrade-node.sh: Upgrade Node.js to v24 using nvm, set as default, and reinstall dependencies

set -e

# Install nvm if not present
if ! command -v nvm &> /dev/null; then
  echo "Installing nvm..."
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
  export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
  [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
fi

# Load nvm
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Install and use Node.js 24
nvm install 24
nvm use 24
nvm alias default 24

# Show Node.js version
node -v

# Clean and reinstall dependencies
rm -rf node_modules package-lock.json
echo "Installing npm dependencies..."
npm install

echo "Node.js and dependencies are now updated! You can now run Prisma and Jest commands."
