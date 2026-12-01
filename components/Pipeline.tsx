import { getBuildInfo } from "./buildInfo"

const steps = [
  {
    name: "Lint and type-check",
    text: "ESLint and tsc --noEmit catch mistakes and type errors before anything is built.",
  },
  {
    name: "Build",
    text: "next build produces the production site, then a script checks the export: every link and image resolves, images have alt text, and the Content-Security-Policy covers every inline script. A failed check stops the run.",
  },
  {
    name: "Security scan",
    text: "npm audit fails the run on high or critical advisories in production dependencies. Trivy scans the repository and reports high and critical findings.",
  },
]

export default function Pipeline() {
  const build = getBuildInfo()

  return (
    <section id="pipeline" className="section section-alt" aria-labelledby="pipeline-title">
      <div className="container narrow">
        <h2 id="pipeline-title">How this site is built</h2>
        <p className="section-intro">
          This site is a Next.js app in a public GitHub repository, hosted on Cloudflare Pages. A GitHub Actions
          workflow runs on every push to main and on every pull request.
        </p>

        <ol className="steps" role="list">
          {steps.map((step) => (
            <li key={step.name}>
              <h3>{step.name}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>

        <h3 className="build-title">Latest build</h3>
        <dl className="build-meta">
          <div>
            <dt>Commit</dt>
            <dd>
              {build.short ? (
                <a href={`${build.repo}/commit/${build.sha}`} target="_blank" rel="noreferrer"><code>{build.short}</code></a>
              ) : (
                <code>local build</code>
              )}
            </dd>
          </div>
          <div>
            <dt>Branch</dt>
            <dd><code>{build.branch || "local"}</code></dd>
          </div>
          <div>
            <dt>Built</dt>
            <dd><code>{build.builtAt}</code></dd>
          </div>
        </dl>
        <div className="build-status">
          {/* Only third-party request on the page: GitHub's own CI badge, so it is scoped in the CSP. */}
          <img
            src={build.badge}
            alt="Status of the latest CI run"
            width={96}
            height={20}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
          />
        </div>

        <p className="link-row">
          <a className="text-link" href={build.workflow} target="_blank" rel="noreferrer">Read the workflow file</a>
          <a className="text-link" href={build.repo} target="_blank" rel="noreferrer">View the source</a>
        </p>
      </div>
    </section>
  )
}
