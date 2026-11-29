<p align="center">
  <h1 align="center">@sentilis/obsidian</h1>
</p>

<p align="center">
  <strong>The official Obsidian plugin for the Sentilis platform.</strong>
</p>

<p align="center">
<a href="./LICENSE" target="_blank"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License" /></a>
<a href="https://obsidian.md" target="_blank"><img src="https://img.shields.io/badge/obsidian-1.5.0%2B-7c3aed.svg" alt="Obsidian Version" /></a>
<a href="https://www.npmjs.com/package/@sentilis/sdk" target="_blank"><img src="https://img.shields.io/npm/v/@sentilis/sdk.svg?label=%40sentilis%2Fsdk" alt="SDK Version" /></a>
</p>

![cover.png](cover.png)
> How your entry looks on Sentilis. [See it live →](https://sentilis.me/en)

## Description

The **Sentilis Obsidian Plugin** brings the Sentilis platform directly into your vault. Built on the Sentilis SDK, [`@sentilis/sdk`](https://www.npmjs.com/package/@sentilis/sdk), it lets you author, validate, and publish **Notes** articles, **Market** products, **Prime** membership plans, **Gallery** works, and **Bio** profiles from your Markdown notes — without ever leaving Obsidian.

> Looking for ready-made starting points? Browse the [Awesome Templates for Bio, Market & Press](https://sentilis.me/en/press/awesome-templates-bio-market-press-6a0b2e43550ca18de60a7d8a).





## Features

- **Notes, Market, Prime, Gallery, and Bio publishing** — push Markdown notes to Sentilis in one click.
- **Multi-profile support** — switch between Sentilis accounts on the fly.
- **Obsidian-native assets** — `![[embeds]]`, standard Markdown images, frontmatter covers, and file attachments resolve automatically.

## Getting Started

### 1. Get your API token

[Sign in](https://sentilis.me/login?utm_source=obsidian&utm_medium=readme&utm_campaign=plugin-docs&utm_content=login) or [sign up](https://sentilis.me/signup?utm_source=obsidian&utm_medium=readme&utm_campaign=plugin-docs&utm_content=signup) at **sentilis.me** and copy the token from your profile. Keep it private.

### 2. Configure a Profile

Open **Settings → Sentilis** and add a profile with:

- **API Token** — the token you copied in step 1.

You can register multiple profiles and switch between them using the command palette:

```text
Sentilis: Change profile
```

### 3. Open the Sidebar

Run the command:

```text
Sentilis: Open sidebar
```

The sidebar lists your Notes, Market, Gallery, and Bio entries for the active profile, with quick actions to view details, open the online URL, copy the link/ID, or delete an item.

### 4. Publish Bio

Create a Markdown file with your Bio frontmatter. Read [What is Bio?](https://about.sentilis.me/bio?utm_source=obsidian&utm_medium=readme&utm_campaign=plugin-docs&utm_content=bio-section) for the full schema.

```md
---
name: Jane Doe
slug: jane-doe
language: en
role: Founder & CEO
status: published
visibility: public
---

# About me

![[avatar.png]]
```

Right-click the file and choose:

```text
Sentilis → Publish to Bio
```

### 5. Publish Notes

Create a Markdown file with Sentilis frontmatter. Read [What is Notes?](https://about.sentilis.me/press?utm_source=obsidian&utm_medium=readme&utm_campaign=plugin-docs&utm_content=press-section) for the full schema.

```md
---
name: My First Note
slug: my-first-note
visibility: public
---

# Hello Sentilis

![[cover.png]]
```

Right-click the file in the explorer and choose:

```text
Sentilis → Publish to Notes
```

> **Who sees it:** notes have no `status`, only `visibility`: `private` (the default: only you), `unlisted` (anyone with the link; not on your page or in search engines), `public` (published on your page) or `prime` (your Prime subscribers). An optional `password:` works with `unlisted` or `public`. An old `status: draft` still keeps the note private, with a warning.

> **Renamed in 5.0:** Press is now **Notes** (*Notas* in Spanish). The menu item, the sidebar tab and the API it talks to (`/api/v1/notes`) all follow; your saved profiles are untouched.

### 6. Publish Market

Create a Markdown file describing your product. Read [What is Market?](https://about.sentilis.me/market?utm_source=obsidian&utm_medium=readme&utm_campaign=plugin-docs&utm_content=market-section) for the full schema.

```md
---
name: My Product
slug: my-product
kind: digital
price: 29
currency: USD
status: published
visibility: public
---

# Product Description

![[cover.png]]
```

Right-click the file and choose:

```text
Sentilis → Publish to Market
```


### 7. Publish Prime

A monthly membership plan. The body is the page a future subscriber reads
before paying. A plan always has a price and a currency, it is billed every
month, and it is either `public` or `private`.

```md
---
name: Monthly Mentoring
price: 29
currency: USD
category: Mentoring
status: published
visibility: public
---

One hour a month with me, on whatever you are building.
```

Right-click the file (or its folder, if it has an `attachments/` folder) and
choose:

```text
Sentilis → Publish to Prime
```

Charging needs Stripe connected on your profile (**Settings → Integrations →
Stripe**). Until then the plan is published but nobody can subscribe, and the
plugin tells you so. Removing a plan does not cancel live subscriptions: to
stop selling, publish it again with `status: archived`.


### 8. Publish Gallery

Hang images on your public profile. The images *are* the entry, not an
illustration of it: a note without at least one image is rejected.

One note carries one or more images — with one it is a single piece, with
several a series, and they hang in the order they appear. Everything but `name`
is optional.

```md
---
name: Morning Light, nº3
year: "2024"
medium: Digital photography
dimensions: 60 × 40 cm
edition: 2/25
series: Interiors
status: published
visibility: public
---

Three rooms, the same hour.

![A beam of light crosses an empty room](./attachments/room-01.png "I. Seven in the morning")
```

The **alt text** describes the work for anyone who cannot see it; the **quoted
title** is the caption printed underneath it on the site.

Right-click the file and choose:

```text
Sentilis → Publish to Gallery
```


## Installation

> 🚀 **Coming soon to the Obsidian Community Plugins directory** — one-click install directly from **Settings → Community Plugins → Browse**. In the meantime, use one of the methods below.

### Manual installation (recommended)

1.  Go to the [GitHub Releases](https://github.com/sentilis/obsidian/releases) page and download the latest `sentilis.zip`.
2.  Extract the archive into your vault's plugins folder:
    ```text
    <VAULT>/.obsidian/plugins/sentilis/
    ```
    The folder should contain `main.js`, `manifest.json`, and `styles.css`.
3.  In Obsidian, open **Settings → Community Plugins**, reload the plugin list, and enable **Sentilis**.

### Symlink installation (for development)

Develop directly from the repository by symlinking it into your vault.

1.  Clone the repository anywhere on your machine:
    ```bash
    $ git clone https://github.com/sentilis/sentilis.obsidian.git
    $ cd sentilis.obsidian
    $ npm install
    $ npm run dev
    ```
    `npm run dev` watches the sources and writes `main.js` at the repo root, next to `manifest.json` and `styles.css` — the layout Obsidian loads through the symlink below.
2.  Symlink the repo into your vault's plugins folder:

    **Linux / macOS**

    ```bash
    $ ln -s /path/to/sentilis.obsidian /path/to/vault/.obsidian/plugins/sentilis
    ```

    **Windows (PowerShell as Administrator)**

    ```powershell
    New-Item -ItemType SymbolicLink `
      -Path "C:\Vault\.obsidian\plugins\sentilis" `
      -Target "C:\Projects\sentilis.obsidian"
    ```

To produce the distributable artifact instead, run `npm run build`: it type-checks, bundles for production and leaves `main.js`, `manifest.json`, `styles.css`, `LICENSE` and `LICENSE-sentilis-sdk` in `dist/` — the exact folder that ships in `sentilis.zip`, ready to copy into a vault.


## Stay in touch

- Website — [https://about.sentilis.me](https://about.sentilis.me?utm_source=obsidian&utm_medium=readme&utm_campaign=plugin-docs&utm_content=stay-in-touch-website)
- X — [https://x.com/SentilisMe](https://x.com/SentilisMe)

## Support

For issues and feature requests, please use the GitHub Issues page.

## License

Sentilis Obsidian Plugin is licensed under the [MIT License](./LICENSE).

The released `main.js` bundles the Sentilis SDK, which is licensed under the GNU Affero General Public License v3.0; its license ships alongside the plugin as `LICENSE-sentilis-sdk`.
