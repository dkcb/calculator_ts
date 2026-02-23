FROM mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm 
RUN npm install -g n8n-node-dev @stoplight/spectral-cli jest typescript ts-node 
USER node 
WORKDIR /home/node/mcp-servers 
RUN git clone --depth 1 https://github.com/czlonkowski/n8n-mcp.git && cd n8n-mcp && npm install && npm run build 
WORKDIR /workspace 
RUN curl -fsSL https://raw.githubusercontent.com/RooCodeInc/Roo-Code/main/apps/cli/install.sh | sh 
ENV PATH="/home/node/.local/bin:/home/node/.roo/bin:$PATH" 
