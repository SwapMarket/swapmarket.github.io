import type log from "loglevel";

import type Backend from "../components/Backend";

type Asset = {
    blockExplorerUrl?: ExplorerUrl;
    blockExplorerApis?: ExplorerUrl[];

    rifRelay?: string;
    contracts?: {
        deployHeight: number;
        smartWalletFactory?: string;
        deployVerifier?: string;
    };
    network?: {
        chainName: string;
        chainId: number;
        rpcUrls: string[];
        nativeCurrency: {
            name: string;
            symbol: string;
            decimals: number;
        };
    };
};

export enum Explorer {
    Mempool = "mempool",
    Esplora = "esplora",
    Blockscout = "blockscout",
}

export type Url = {
    normal: string;
    tor?: string;
};

export type ExplorerUrl = Url & {
    id: Explorer;
};

type Backend = {
    alias: string;
    apiUrl: Url;
    contact: string;
    // Name of the Vite env var holding this backend's own secret. When set,
    // requests to this backend are signed with an HMAC-SHA256 of the
    // payload, keyed by that secret, sent as the "x-api-signature" header
    authSecretEnv?: string;
    // Hidden from the backend list and never picked as the default. Keeps its
    // index, so persisted swaps and the other backends' numbering stay valid
    disabled?: boolean;
};

export type Config = {
    network?: "mainnet" | "testnet" | "regtest";
    backends?: Backend[];
    isBoltzClient?: boolean;
    boltzClientApiUrl?: string;
    isBeta?: boolean;
    isPro?: boolean;
    assets?: Record<string, Asset>;
    torUrl?: string;
} & typeof defaults;

// Where SwapMarket's sites are on GitHub Pages: this app at the root, the others under /<name>/ (src/utils/sites.ts)
const pagesUrl = "https://swapmarket.github.io/";

const defaults = {
    // Disables API endpoints that create cooperative signatures for claim
    // and refund transactions
    // **Should only be enabled for testing purposes**
    cooperativeDisabled: false,

    preventReloadOnPendingSwaps: true,

    loglevel: "info" as log.LogLevelDesc,
    defaultLanguage: "en",
    supportUrl:
        "https://github.com/SwapMarket/swapmarket.github.io/blob/main/README.md",
    discordUrl: "",
    githubUrl: "https://github.com/SwapMarket",
    repoUrl: "https://github.com/SwapMarket/swapmarket.github.io",
    docsUrl: `${pagesUrl}docs/`,
    pagesUrl,
    // SwapMarket's Nostr key, which its nsites are published under: <npub>.<gateway> for this app, and
    // <the key in base36><name>.<gateway> for the others
    npub: "npub1xhklzztd83v34zsf9da2gvfrctj5wcsvsx09er9v26jy7r0uq8yq4vme7d",
    nsiteKey36: "1cdzwdkc0uepk5ll8mhpcbyw3xh8gakldbfdq8fphhqnv503bc",
    // The site the Stablecoins menu item opens; empty hides the item
    stablecoinsSite: "liq2any",
    // The gateway the footer's Nsite link uses for this app's copy on Nostr (src/utils/sites.ts). nsite.lol never picked up a later
    // manifest of a site it had served, while nwb.tf showed each within minutes (2026-11-19).
    nsiteGateway: "nwb.tf",
    partnerUrl: "https://partner.boltz.exchange",
    nostrUrl: "https://iris.to/swapmarket",
    statusUrl: "https://status.boltz.exchange",
    testnetUrl: `${pagesUrl}testnet/`,
    regtestUrl: "https://github.com/BoltzExchange/regtest/",
    email: "swapmarket.wizard996@passinbox.com",
    dnsOverHttps: "https://1.1.1.1/dns-query",
    chatwootUrl: "https://support.boltz.exchange",
    preimageValidation: "https://validate-payment.com",
    simplexUrl:
        "https://smp14.simplex.im/a#_wHsmPckmoIeIKZ2WmKs6nrSSH_bbnb3Lj3voA8UO7k",
    rateProviders: {
        Yadio: "https://api.yadio.io/exrates/btc",
        Kraken: "https://api.kraken.com/0/public/Ticker",
        Mempool: "https://mempool.space/api/v1/prices",
    },
};

const isTor = () => window?.location.hostname.endsWith(".onion");

const chooseUrl = (url?: Url) =>
    url ? (isTor() && url.tor ? url.tor : url.normal) : undefined;

const baseConfig: Config = defaults;

export { baseConfig, chooseUrl };
