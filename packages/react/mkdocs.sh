#!/bin/bash
mkdir -p ../../sites/dev/prebuild/jsdoc/react/components

for dir in components/*; do
  echo $dir
  jsdoc -c jsdoc.json $dir/* > ../../sites/dev/prebuild/jsdoc/react/$dir.json
done
