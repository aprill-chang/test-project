# AGENTS.md

## Cloud-specific instructions

This is a minimal Node.js/TypeScript CLI agent project. Standard commands are defined in `package.json` scripts:

- **Dev mode**: `npm run dev` (uses `tsx` for direct TS execution)
- **Build**: `npm run build` (compiles to `dist/`)
- **Lint**: `npm run lint` (ESLint with TypeScript rules)
- **Test**: `npm test` (vitest)
- **Start built app**: `npm start`

The agent reads from stdin and writes to stdout. For non-interactive testing, pipe input: `echo -e "hello\nquit" | npm run dev`.

No external services, databases, or Docker required.
