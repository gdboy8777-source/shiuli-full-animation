#!/usr/bin/env bash
# usage: scripts/film/run.sh stills|check ...
set -e
name=$1; shift
npx esbuild scripts/film/$name.tsx --bundle --platform=node --format=cjs --jsx=automatic --outfile=/tmp/film-$name.cjs --external:@resvg/resvg-js --log-level=warning
NODE_PATH=$PWD/node_modules node /tmp/film-$name.cjs "$@"
