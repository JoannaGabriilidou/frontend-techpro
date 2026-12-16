console.log("error");
document.getElementById("title").textContent = "Hello from Javascript!";
document.getElementById("myButton").addEventListener("click", () => {
  document.getElementById("message").textContent = "You clicked the button!";
});
