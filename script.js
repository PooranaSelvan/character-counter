// Input
let userInput = document.getElementById("userInput");
let excludeSpace = document.getElementById("exclude-space");
let charLimit = document.getElementById("char-limit");
let charCheckbox = document.getElementById("char-checkbox");

// Output
let totalCharOutput = document.getElementById("total-char");
let wordCountOutput = document.getElementById("word-count");
let sentenceCountOutput = document.getElementById("sentence-count");


userInput.addEventListener("input", async () => {
     // console.log(userInput.value);

     totalCharacters();
     wordCount();
     sentenceCount();
});


// Showing char limit
charCheckbox.addEventListener("click", () => {
     charCheckbox.checked ? charLimit.style.display = "flex" : charLimit.style.display = "none";
});


// exclude space
excludeSpace.addEventListener("click", () => {
     if(!excludeSpace.checked){
          totalCharOutput.innerText = userInput.value.length;
     } else {
          let arr = userInput.value.split(" ");
          totalCharOutput.innerText = arr.join("").length;
     }
});



// total caracters
const totalCharacters = () => {
     // console.log(excludeSpace.checked);
     // console.log(charLimit);

     if(!+charLimit.value){
          userInput.style.border = "2px solid #D3A1FA";

          if(!excludeSpace.checked){
               totalCharOutput.innerText = userInput.value.length;
          } else {
               let arr = userInput.value.split(" ");
               totalCharOutput.innerText = arr.join("").length;
          }
     } else {
          // console.log(userInput.value.length, +charLimit.value);

          if(userInput.value.length <= +charLimit.value){
               userInput.style.border = "2px solid #D3A1FA";

               if(!excludeSpace.checked){
                    totalCharOutput.innerText = userInput.value.length;
               } else {
                    let arr = userInput.value.split(" ");
                    totalCharOutput.innerText = arr.join("").length;
               }
          } else {
               userInput.style.border = "2px solid red";
               userInput.value = userInput.value.slice(0, +charLimit.value);
               return;
          }
     }

     if(userInput.value.length === 0) totalCharOutput.innerText = '0';
}


// Word Count
const wordCount = () => {
     let arr = userInput.value.split(/[\s.,;!:]/g);
     
     wordCountOutput.innerText = arr.filter(ele => ele.length > 0).length;

     if(userInput.value.length === 0) wordCountOutput.innerText = '0';
}


// // Sentence Count
const sentenceCount = () => {
     let arr = userInput.value.match(/[.]+/g);
     // console.log(arr);

     if(arr === null){
          sentenceCountOutput.innerText = '0';
          return;
     }

     sentenceCountOutput.innerText = arr.length;

     if(userInput.value.length === 0) sentenceCountOutput.innerText = '0';
}