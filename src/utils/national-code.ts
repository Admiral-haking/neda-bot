export function generateCode(): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const digits = '0123456789';

    const getRandomChar = (chars: string) =>
        chars.charAt(Math.floor(Math.random() * chars.length));

    const letterPart = getRandomChar(letters) + getRandomChar(letters);
    const numberPart = Array.from({ length: 4 }, () => getRandomChar(digits)).join('');

    return letterPart + numberPart;
}