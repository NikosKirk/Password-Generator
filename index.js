

function pressButton(){

    function generatePassword(length,incldueLowercase,includeUppercase,includeNumbers,includeSymbols){

        const lowercaseChars ="abcdefghijklmnopqrstuvwxyz";
        const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbersChars = "01234567890";
        const symbolChars = "!@#$%^&*()-="; 

        let allowedChars = "";
        let password  = "";

        allowedChars += incldueLowercase ? lowercaseChars : "";
        allowedChars += includeUppercase ? uppercaseChars : "";
        allowedChars += includeNumbers ? numbersChars : "";
        allowedChars += includeSymbols ? symbolChars : "";

        if(length <=0){
            return `(password length must be at least 1)`;
        }
        if(allowedChars.length ===0){
            return `(Atleast 1 set of characters needs to be selected)`;
        }

        for(let i=0; i < length; i++){
            const randomIndex = Math.floor(Math.random() * allowedChars.length);
            password += allowedChars[randomIndex];
        }
        return password;
    }
    const numbers=document.getElementById("numbers").value;

    var lowerCase = document.getElementById("includeLowerCase").checked;
    var upperCase = document.getElementById("includeUpperCase").checked;
    var number = document.getElementById("includeNumbers").checked;
    var symbols = document.getElementById("includeSymbols").checked;

    const passwordLength = numbers;
    const incldueLowercase = lowerCase;
    const includeUppercase = upperCase;
    const includeNumbers = number;
    const includeSymbols = symbols;
    const password = generatePassword(passwordLength,
                                    incldueLowercase,
                                    includeUppercase,
                                    includeNumbers,
                                    includeSymbols);
    

    const showPassword = document.getElementById("showPassword");

    showPassword.value = password;    
    console.log(`Generated password: ${password}`);

}