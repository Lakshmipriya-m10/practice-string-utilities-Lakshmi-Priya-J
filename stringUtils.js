function capitalize(str)
{
    if(typeof str !== "string" || str === ""){
        return `Agrument must be a string`;
    }
    let firstLetter = str[0].toUpperCase();
    let remainingLetter = str.slice(1);
    return `${firstLetter}${remainingLetter}`;
}
function reverse(str)
{
    if(typeof str !== "string"|| str === ""){
        return `Agrument must be a string`;
    }
    let reverseStr = str.split("").reverse().join("");
    return `Reverse String : ${reverseStr}`;
}

function contains(str, substr){
    if(typeof str !== "string"|| str === ""){
        return `Agrument must be a string`;
    }
    else if (str.includes(substr)) {
        return true;
    } else {
        return false;
    }
}
module.exports = {capitalize, reverse, contains};


/*console.log(capitalize(1254));
console.log(reverse("hello"));
console.log(contains("hello","hello"));
console.log(contains("Hello","hello"));*/