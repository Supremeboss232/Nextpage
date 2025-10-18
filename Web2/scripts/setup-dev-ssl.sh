#!/usr/bin/env bash
set -e
echo "Generating self-signed local certs..."
mkdir -p .certs
openssl req -x509 -newkey rsa:4096 -sha256 -days 365 -nodes -out .certs/localhost.crt -keyout .certs/localhost.key -subj "/CN=localhost"
echo "Certs generated in .certs/"
