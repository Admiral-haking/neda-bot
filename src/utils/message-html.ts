export function html() {

    let message = '';

    function text(str: string | number) {
        message += `${str}`;
        return object;
    }

    function bold(str: string | number) {
        message += `<b>${str}</b>`;
        return object;
    }

    function line() {
        message += '\n';
        return object;
    }

    function italic(str: string | number) {
        message += `<i>${str}</i>`;
        return object;
    }

    function strike(str: string | number) {
        message += `<s>${str}</s>`;
        return object;
    }

    function underline(str: string | number) {
        message += `<u>${str}</u>`;
        return object;
    }


    function pre(language: string, str: string) {
        message += `<pre language="${language}">${str}</pre>`;
        return object;
    }


    const object = {
        text,
        bold,
        line,
        italic,
        strike,
        underline,
        pre,
        output: () => message
    }

    return object
}