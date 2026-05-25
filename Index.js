// RANDOM PASSWORD GENERATOR

function generatorPassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {

    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';

    let allowedChars = '';
    let password = '';

    allowedChars += includeLowercase ? lowercase : '';
    allowedChars += includeUppercase ? uppercase : '';
    allowedChars += includeNumbers ? numberChars : '';
    allowedChars += includeSymbols ? symbolChars : '';

    // validations (must be separate)
    if(length <= 0){
        return '(password length must be at least 1)';
    }

    if(allowedChars.length === 0){
        return '(At least one character type must be selected)';
    }

    // generate password
    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
}

const passwordLength = 12;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const generatePassword = generatorPassword(
    passwordLength,
    includeLowercase,
    includeUppercase,
    includeNumbers,
    includeSymbols
);

console.log(`Generated Password: ${generatePassword}`);



