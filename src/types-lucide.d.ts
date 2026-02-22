// Temporary module shim for lucide-react to satisfy the TypeScript language server
// (lucide-react ships its own types, but some TS server configs / bundler resolution
// can fail to pick them up on Windows/workspace setups). Remove this when the
// TS server resolves the package types correctly.

declare module 'lucide-react';
