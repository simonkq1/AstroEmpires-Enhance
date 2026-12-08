export type Server = 'borealis' | 'cosmos';

export function getSupportedServer(hostname: string): Server | null {
    if (hostname === 'borealis.astroempires.com') return 'borealis';
    if (hostname === 'cosmos.astroempires.com') return 'cosmos';
    return null;
}
