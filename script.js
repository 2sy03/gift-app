const message = `Hello, Happy Birthday! Kamusta ka naman? I hope you're doing well as always.\nI truly hope today na it brings you peace, and happiness that you deserve. ginawa kona lang to so I don't ruin your day.\n\nEven though you hate me na, i still want to see you achieve your goals. I'll always be proud and cheering for you silently.\n\nAnyways, always stay healthy and focus on your studies babyee! :).` ;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
