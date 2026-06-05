FROM node:latest

ENV DEBIAN_FRONTEND=noninteractive

# Install system tools
RUN apt-get update && apt-get install -y \
    smbclient \
    cifs-utils \
    iputils-ping \
    net-tools \
    vim \
    git \
    sqlite3 \
    curl \
    ca-certificates \
    gnupg \
    && rm -rf /var/lib/apt/lists/*

# Install GitHub CLI
RUN mkdir -p -m 755 /etc/apt/keyrings \
    && curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg \
      | dd of=/etc/apt/keyrings/githubcli-archive-keyring.gpg \
    && chmod go+r /etc/apt/keyrings/githubcli-archive-keyring.gpg \
    && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" \
      > /etc/apt/sources.list.d/github-cli.list \
    && apt-get update \
    && apt-get install -y gh \
    && rm -rf /var/lib/apt/lists/*

# Install Angular CLI globally
RUN npm install -g @angular/cli

# Create app directories
RUN mkdir -p /app/data /mnt /app/web

WORKDIR /app

CMD sh -c "\
    mkdir -p /mnt /app/data && \
    mount -t cifs //192.168.1.10/tumblr$ /mnt \
      -o credentials=/app/web/smbcredentials,iocharset=utf8,vers=3.0 || \
      echo 'SMB mount failed. Container still started.' && \
    exec bash"
