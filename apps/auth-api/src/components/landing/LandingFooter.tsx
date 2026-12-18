import { AppLogo } from "@openbot/brand";
import type { JSX } from "@solidjs/web";
import { Link } from "@tanstack/solid-router";
import { For, Show } from "solid-js";
import { EXTERNAL_LINK_REL, FOOTER_COLUMNS, type FooterLink, OPENBOT_LINKS } from "../../lib/landing-links";
import { localizedPath } from "../../lib/site-paths";
import { createLandingReveal } from "./createLandingReveal";
import { LandingIcon } from "./LandingIcon";
import { useSiteChrome, useSitePath } from "./SiteText";

const GITHUB_MARK_PATH =
  "M12 .7C5.7.7.8 5.6.8 11.9c0 5 3.2 9.3 7.6 10.8.6.1.8-.3.8-.6v-2.2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.5-.3-5.1-1.2-5.1-5.6 0-1.2.4-2.2 1.2-3-.1-.3-.5-1.5.1-3 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.7 6 18.8 6.3 18.8 6.3c.6 1.5.2 2.7.1 3 .8.8 1.2 1.8 1.2 3 0 4.4-2.6 5.3-5.1 5.6.4.4.8 1.1.8 2.1v3.2c0 .3.2.7.8.6a11.2 11.2 0 0 0 7.6-10.8C23.2 5.6 18.3.7 12 .7Z";

interface FooterSocial {
  label: string;
  href: string;
  Mark: () => JSX.Element;
}

function pathMark(path: string) {
  return () => (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

const TELEGRAM_MARK_PATH =
  "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z";

const SOCIALS: readonly FooterSocial[] = [
  { label: "GitHub", href: OPENBOT_LINKS.repository, Mark: pathMark(GITHUB_MARK_PATH) },
  { label: "Telegram", href: OPENBOT_LINKS.telegram, Mark: pathMark(TELEGRAM_MARK_PATH) },
];

export function LandingFooter() {
  let footerRef: HTMLElement | undefined;
  const chrome = useSiteChrome();
  const text = () => chrome().text.footer;
  const revealed = createLandingReveal(() => footerRef);

  const revealState = () => (revealed() ? "true" : "false");

  return (
    <footer ref={footerRef} class="landing-footer" data-slot="landing-footer" lang={chrome().lang}>
      <div class="landing-footer-inner">
        <div class="landing-footer-grid">
          <div class="landing-footer-brand" data-revealed={revealState()}>
            <Link
              class="landing-footer-lockup"
              to={localizedPath("/", chrome().locale)}
              aria-label={chrome().text.home}
            >
              <AppLogo variant="production" class="landing-footer-logo" />
              <span>KiyaCodBots</span>
            </Link>

            <p class="landing-footer-description">{text().description}</p>

            <Link class="landing-footer-cta" to="/download">
              <span>{text().download}</span>
              <LandingIcon name="download" />
            </Link>

            <div class="landing-footer-socials">
              <For each={SOCIALS}>
                {(social) => (
                  <a
                    class="landing-footer-social"
                    href={social.href}
                    target="_blank"
                    rel={EXTERNAL_LINK_REL}
                    aria-label={social.label}
                  >
                    <span class="landing-visually-hidden">{social.label}</span>
                    <social.Mark />
                  </a>
                )}
              </For>
            </div>
          </div>

          <nav class="landing-footer-columns" aria-label={text().navigation} data-revealed={revealState()}>
            <For each={FOOTER_COLUMNS}>
              {(column) => (
                <div class="landing-footer-column">
                  <h2>{text().columns[column.id]}</h2>
                  <ul>
                    <For each={column.links}>
                      {(link) => (
                        <li>
                          <FooterNavLink link={link} />
                        </li>
                      )}
                    </For>
                  </ul>
                </div>
              )}
            </For>
          </nav>
        </div>

        <div class="landing-footer-bottom" data-revealed={revealState()}>
          <p>{text().rights}</p>
          <div class="landing-footer-meta">
            <Link to="/download">
              <span class="landing-footer-availability" aria-hidden="true" />
              {text().available}
            </Link>
            <p class="landing-footer-made">
              {text().made.before}
              <LandingIcon name="heart" label={text().love} />
              {text().made.after}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterNavLink(props: { link: FooterLink }) {
  const chrome = useSiteChrome();
  const path = useSitePath();
  const label = () => {
    const name = props.link.label;
    return typeof name === "string" ? name : chrome().text.footer.links[name.text];
  };
  const external = () => (props.link.external ? props.link : undefined);
  const page = () => (props.link.external || "slug" in props.link ? undefined : props.link);
  const article = () => (!props.link.external && "slug" in props.link ? props.link : undefined);

  return (
    <>
      <Show when={external()}>
        {(link) => (
          <a href={link().href} target="_blank" rel={EXTERNAL_LINK_REL}>
            {label()}
          </a>
        )}
      </Show>
      <Show when={page()}>
        {(link) => (
          <Show when={link().hash} fallback={<Link to={path(link().to)}>{label()}</Link>}>
            {(hash) => (
              <Link to={path(link().to)} hash={hash()}>
                {label()}
              </Link>
            )}
          </Show>
        )}
      </Show>
      <Show when={article()}>
        {(link) => (
          <Link to={link().to} params={{ slug: link().slug }}>
            {label()}
          </Link>
        )}
      </Show>
    </>
  );
}
