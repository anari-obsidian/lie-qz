import { jsx, jsxs } from "preact/jsx-runtime"

const classes = (...values) => values.filter(Boolean).join(" ")

const pathToRoot = (slug) => {
  const rootPath = (slug ?? "")
    .split("/")
    .filter((segment) => segment !== "")
    .slice(0, -1)
    .map(() => "..")
    .join("/")
  return rootPath.length === 0 ? "." : rootPath
}

export const PageTitle = () => {
  const Component = ({ fileData, cfg, displayClass }) => {
    const title = cfg?.pageTitle ?? "lost-in-economics"
    const baseDir = pathToRoot(fileData.slug)

    return jsx("h2", {
      class: classes(displayClass, "page-title"),
      children: jsx("a", {
        href: baseDir,
        "aria-label": title,
        children: jsxs("span", {
          class: "page-title-logo-wrap",
          children: [
            jsx("img", {
              class: "page-title-logo page-title-logo--light",
              src: `${baseDir}/static/logo-light.png`,
              alt: title,
              width: 218,
              height: 44,
            }),
            jsx("img", {
              class: "page-title-logo page-title-logo--dark",
              src: `${baseDir}/static/logo-dark.png`,
              alt: title,
              width: 218,
              height: 44,
            }),
          ],
        }),
      }),
    })
  }

  Component.css = `
.page-title {
  margin: -2.25rem 0 0 0;
  line-height: 0;
  width: 100%;
}

.page-title a {
  display: block;
  width: 100%;
}

.page-title-logo-wrap {
  display: block;
  width: 100%;
}

.page-title-logo {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  margin: 0;
  border-radius: 0;
}

.page-title-logo--light {
  display: block;
}

.page-title-logo--dark {
  display: none;
}

:root[saved-theme="dark"] .page-title-logo--light {
  display: none;
}

:root[saved-theme="dark"] .page-title-logo--dark {
  display: block;
}

@media all and (max-width: 800px) {
  .page-title {
    margin: 0;
    width: auto;
  }

  .page-title a,
  .page-title-logo-wrap {
    display: inline-flex;
    align-items: center;
    width: auto;
  }

  .page-title-logo {
    width: auto;
    height: 1.5rem;
  }
}
`

  return Component
}
