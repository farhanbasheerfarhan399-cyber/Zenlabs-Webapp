#!/bin/bash
echo "Cleaning Next.js and webpack cache..."
rm -rf .next
rm -rf node_modules/.cache
echo "Cleanup complete. Please restart your dev server with 'pnpm dev'."
