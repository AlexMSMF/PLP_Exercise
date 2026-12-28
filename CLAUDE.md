@AGENTS.md

# PLP Exercise

A product listing page (PLP) built with data from the Fake Store API.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Data: [Fake Store API](https://fakestoreapi.com)

## How we work

- One feature per turn. I name the feature, and you help me write it.
- Stay on that feature. Suggest anything extra instead of adding it.
- I review the code and may write parts of it with you, so keep changes small and explain them.
- Track the feature in `context/current-feature.md`. When I say it is finished, move it to History as a bullet point.

## File structure

| Folder        | What goes in it                                  |
| ------------- | ------------------------------------------------ |
| `app/`        | Routes, layouts and global styles                |
| `components/` | React components                                 |
| `lib/`        | Fake Store API calls                             |
| `utils/`      | Small helper functions, such as formatting       |
| `types/`      | Shared TypeScript types                          |
| `config/`     | Settings, such as what shows between products    |

- One component per file, always.
- One function per file whenever possible, with the file named after what it holds.
- Separate concerns by file and folder: for example, components don't contain API calls.
- Create a folder when a feature first needs it.

## Code rules

- Keep code simple and clean.
- Never use `any`.
- Never add a package without my authorization.

## Before you're done

- Run `npm run lint` and fix any problems it reports in the code you changed.
