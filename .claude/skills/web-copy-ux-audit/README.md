# Web Copy & UX Audit — Claude Code Skill

## Install in one project

Copy the `web-copy-ux-audit` folder into the root of your website repository so the final path is:

`.claude/skills/web-copy-ux-audit/SKILL.md`

If the `.claude/skills/` folders do not exist, create them.

## Install globally

To make it available across projects, copy the folder to:

`~/.claude/skills/web-copy-ux-audit/SKILL.md`

Use project installation if you want the skill versioned with the website repository.

## Use it

Open Claude Code at the project root and ask:

> Run the `web-copy-ux-audit` skill on this website. Audit the available pages and provide the full report in Spanish. Do not modify files.

For a focused audit:

> Use `web-copy-ux-audit` to audit the homepage and the individual therapy service page. Prioritize value proposition, CTAs, section order, and brand voice. Do not edit files.

The skill can only assess what Claude Code can access. For a broad live-site audit, provide the public URL and ensure suitable browser/crawl access is available.
