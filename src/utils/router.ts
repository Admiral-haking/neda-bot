export function parseUrl(urlString: string): { path: string; query: Record<string, string> } {
    // Split the string into path and query parts
    const [path, queryString] = urlString.split('?');

    const query: Record<string, string> = {};

    // If there's a query string, parse it
    if (queryString) {
        queryString.split('&').forEach(pair => {
            const [key, value] = pair.split('=');
            query[key] = value;
        });
    }

    return { path, query };
}