const original = "Madam"

const newWord = original.split("").reverse().join("");

if(original.toLowerCase() === newWord.toLocaleLowerCase()){
    console.log("It is palidrom")
}else{
    console.log("It is not palidrome")
}