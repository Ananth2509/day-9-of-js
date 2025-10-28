let textArea = document.getElementById("textInput");
let wordCountDisplay = document.getElementById("wordCount");
textArea.addEventListener("input",function(){
    let text = textArea.value;
    text= text.trim();
    let words = text.split(/\s+/);
    let count;
    if(text=="")
    {
        count=0;
    }
    else{
        count = words.length;
    }

    wordCountDisplay.textContent = "Word count :" + count;

});