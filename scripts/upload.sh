#!/bin/bash
# Script used to upload to PROD

echo "1. Build application"
nuxt build

echo "2. Delete old ecosystem"
ssh guskikalola@192.168.0.42 'export PATH="$HOME/.yarn/bin:$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && cd Portfolio && pm2 del ecosystem.config.cjs'

echo "3. Delete old output"
ssh guskikalola@192.168.0.42 'cd ~/Portfolio && rm -rf .output'

echo "4. Upload output"
rsync -avz  /home/guskikalola/Nextcloud/Proyects/Portfolio/.output/ guskikalola@192.168.0.42:/home/guskikalola/Portfolio/.output

echo "5. Upload ecosystem file"
rsync -avz  /home/guskikalola/Nextcloud/Proyects/Portfolio/ecosystem.config.cjs guskikalola@192.168.0.42:/home/guskikalola/Portfolio/ecosystem.config.cjs

echo "6. Start new ecosystem"
ssh guskikalola@192.168.0.42 'export PATH="$HOME/.yarn/bin:$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && cd Portfolio && pm2 start ecosystem.config.cjs'

echo "7. Save pm2 state"
ssh guskikalola@192.168.0.42 'export PATH="$HOME/.yarn/bin:$HOME/.nvm/versions/node/v24.20.0/bin:$PATH" && cd Portfolio && pm2 save'
