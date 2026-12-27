# Design

## Context

See `proposal.md`. The uploaded image is a JPG (`media_1798386287087_78901432.jpg`) featuring the neon-green TaskFlow checklist icon and wordmark on a dark background.

## Decisions

1. **Store in `Todo-List Frontend/public/taskflow-logo.jpg`**
   - Serving from `public/` allows both `index.html` (`/taskflow-logo.jpg` favicon) and React components (`<Box component="img" src="/taskflow-logo.jpg" ... />`) to reference the single asset cleanly without duplicating files.
   - Use `objectFit: 'cover'` with rounded corners (`borderRadius: '8px'`) so it fits cleanly inside the navbar and auth branding panels.

2. **Title & Favicon in `index.html`**
   - Set `<link rel="icon" type="image/jpeg" href="/taskflow-logo.jpg" />` and `<title>TaskFlow — Todo List App</title>`.
