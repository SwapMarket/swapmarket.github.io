import { config } from "../config";

// SwapMarket's sites are on GitHub Pages (config.pagesUrl), and also nsites (NIP-5A) under SwapMarket's key, each its own
// subdomain on a gateway: <key in base36><name>.<gateway>, or <npub>.<gateway> for the root site, this app. A link opened on
// one of those stays on the same gateway; anywhere else, including a copy under another key, it goes to GitHub Pages.

// The gateway the app is served from, when it is one of SwapMarket's nsites; null anywhere else. An app already on Nostr needs no
// link to its copy on Nostr.
export const nsiteGateway = (
    hostname: string = window.location.hostname,
): string | null => {
    const [label, ...gateway] = hostname.split(".");
    const named =
        label.startsWith(config.nsiteKey36) &&
        /^[a-z0-9-]{1,13}$/.test(label.slice(config.nsiteKey36.length));
    return gateway.length > 0 && (label === config.npub || named)
        ? gateway.join(".")
        : null;
};

// A site's address on an nsite gateway, wherever the app is opened.
export const nsiteUrl = (name: string, gateway: string): string =>
    `https://${name ? config.nsiteKey36 + name : config.npub}.${gateway}/`;

// name: a site's path on GitHub Pages and suffix on a gateway, such as config.stablecoinsSite, or "" for this app.
export const siteUrl = (
    name: string,
    hostname: string = window.location.hostname,
): string => {
    const gateway = nsiteGateway(hostname);
    if (gateway !== null) {
        return nsiteUrl(name, gateway);
    }
    return `${config.pagesUrl}${name ? `${name}/` : ""}`;
};
