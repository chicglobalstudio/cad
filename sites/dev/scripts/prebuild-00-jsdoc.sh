#!/bin/bash
mkdir -p ./prebuild/jsdoc/react/components
cd ../../packages/react
for dir in ./components/*; do
  jsdoc -c jsdoc.json $dir/* > ../../sites/dev/prebuild/jsdoc/react/$dir.json
done
cd -
