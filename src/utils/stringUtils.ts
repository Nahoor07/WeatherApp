export const toPascalCase = (str: string) => {
    if (!str || typeof str !== 'string') return '';

    return str
        .replace(/[_\-\s]+/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join('');
};


export const toTitleCase = (str: string) => {
    if (!str || typeof str !== 'string') return '';

    return str
        .toLowerCase()
        .replace(/[_\-\s]+/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};
