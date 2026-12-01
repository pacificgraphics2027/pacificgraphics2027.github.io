export {};

const toggle = document.querySelector<HTMLButtonElement>(".menu-toggle");
const navigation = document.querySelector<HTMLElement>("#site-navigation");

if (toggle && navigation) {
  const compact = window.matchMedia("(max-width: 1279px)");
  const setMenu = (open: boolean) => {
    const expanded = compact.matches && open;
    toggle.setAttribute("aria-expanded", String(expanded));
    navigation.hidden = compact.matches && !expanded;
  };
  const syncViewport = () => {
    const toggleHadFocus = document.activeElement === toggle;
    toggle.hidden = !compact.matches;
    if (compact.matches && navigation.contains(document.activeElement))
      toggle.focus();
    setMenu(false);
    if (!compact.matches && toggleHadFocus) {
      navigation.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  };
  toggle.addEventListener("click", () =>
    setMenu(toggle.getAttribute("aria-expanded") !== "true"),
  );
  navigation.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a");
    if (!link) return;
    const url = new URL(link.href);
    if (url.pathname !== window.location.pathname || !url.hash) return;
    const target = document.getElementById(
      decodeURIComponent(url.hash.slice(1)),
    );
    if (!target) return;
    setMenu(false);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), {
      once: true,
    });
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggle.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (
      !(event.target instanceof Node) ||
      navigation.contains(event.target) ||
      toggle.contains(event.target)
    )
      return;
    if (navigation.contains(document.activeElement)) toggle.focus();
    setMenu(false);
  });
  compact.addEventListener("change", syncViewport);
  syncViewport();
  document.documentElement.classList.add("has-site-menu");
}
