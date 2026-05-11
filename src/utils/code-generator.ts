export function generateCode(): string {
    // Helper function to get a random alphabet character (A-Z)
    const getRandomLetter = (): string => {
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        return alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    };

    // Helper function to get a random digit (0-9)
    const getRandomDigit = (): string => {
        return Math.floor(Math.random() * 10).toString();
    };

    // Create an array to hold our characters
    const chars: string[] = new Array(6);

    // First character is always a letter
    chars[0] = getRandomLetter();

    // Determine which other position will be a letter (positions 1-5 in array indices)
    const secondLetterPos = Math.floor(Math.random() * 5) + 1; // 1-5

    // Fill the array
    for (let i = 1; i < 6; i++) {
        if (i === secondLetterPos) {
            chars[i] = getRandomLetter();
        } else {
            chars[i] = getRandomDigit();
        }
    }

    // Join the array into a string and return
    return chars.join('');
}
