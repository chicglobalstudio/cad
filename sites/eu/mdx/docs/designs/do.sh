find . -name "readme.mdx" | while read -r file; do
  mv "$file" "$(dirname "$file")/index.mdx"
done
