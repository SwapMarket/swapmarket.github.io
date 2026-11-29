import { config } from "../../src/config";
import { nsiteGateway, nsiteUrl, siteUrl } from "../../src/utils/sites";

const { npub, nsiteKey36: key36, pagesUrl } = config;
const site = config.stablecoinsSite;

describe("siteUrl", () => {
    test("links go to GitHub Pages from anywhere but an nsite", () => {
        for (const host of [
            new URL(pagesUrl).hostname,
            "localhost",
            "example.com",
        ]) {
            expect(siteUrl(site, host)).toEqual(`${pagesUrl}${site}/`);
            expect(siteUrl("", host)).toEqual(pagesUrl);
        }
    });

    test("links stay on the gateway of an nsite under SwapMarket's key", () => {
        for (const host of [
            `${npub}.nsite.lol`,
            `${key36}${site}.nsite.lol`,
            `${key36}sol2base.nsite.lol`,
        ]) {
            expect(siteUrl(site, host)).toEqual(
                `https://${key36}${site}.nsite.lol/`,
            );
            expect(siteUrl("", host)).toEqual(`https://${npub}.nsite.lol/`);
        }
        expect(siteUrl(site, `${npub}.nwb.tf`)).toEqual(
            `https://${key36}${site}.nwb.tf/`,
        );
    });

    test("another key, or a lookalike, does not count", () => {
        for (const host of [
            `${"0".repeat(50)}${site}.nsite.lol`,
            `${npub.slice(0, -1)}x.nsite.lol`,
            `${key36}UPPER.nsite.lol`,
            `${key36}waytoolongname.nsite.lol`,
            `x${key36}${site}.nsite.lol`,
            npub,
        ]) {
            expect(siteUrl(site, host)).toEqual(`${pagesUrl}${site}/`);
        }
    });

    test("nsiteUrl gives a site's address on a gateway", () => {
        expect(nsiteUrl("", "nwb.tf")).toEqual(`https://${npub}.nwb.tf/`);
        expect(nsiteUrl(site, "nwb.tf")).toEqual(
            `https://${key36}${site}.nwb.tf/`,
        );
    });

    test("nsiteGateway knows when the app is already one of SwapMarket's nsites", () => {
        expect(nsiteGateway(`${npub}.nwb.tf`)).toEqual("nwb.tf");
        expect(nsiteGateway(`${key36}${site}.nsite.lol`)).toEqual("nsite.lol");
        for (const host of [
            new URL(pagesUrl).hostname,
            "localhost",
            `${"0".repeat(50)}${site}.nwb.tf`,
            npub,
        ]) {
            expect(nsiteGateway(host)).toBeNull();
        }
    });
});
