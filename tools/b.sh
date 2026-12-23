#!/bin/bash
# build one or more libs: install, bundle, render-check
cd /home/claude/live; for l in "$@"; do echo "=== $l"; (cd $l && npm i --no-audit --no-fund --legacy-peer-deps 2>&1 | grep -iE 'npm err' | head -5; timeout 400 npx vite build 2>&1 | grep -vE 'annotation|^$|/\*\*|esbuild|regexes|will drop|esolving|comment will' | head -${H:-14}); du -sh out/$l | cut -f1; timeout 500 python3 check.py $l 2>&1 | grep -vE 'agent-proxy|^- |^If a host|^Allowed|^Use the'; done
