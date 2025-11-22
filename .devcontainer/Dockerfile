FROM mcr.microsoft.com/vscode/devcontainers/javascript-node:18

RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
  && apt-get -y install --no-install-recommends jq build-essential curl

RUN corepack enable \
  && npm install -g yarn pnpm hardhat@latest

COPY .devcontainer/post-create.sh /tmp/post-create.sh
RUN chmod +x /tmp/post-create.sh

USER vscode
WORKDIR /workspace
