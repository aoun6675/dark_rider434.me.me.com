const ownerEmail="aounasif6675@gmail.com",ownerPhone="03005702588";
document.getElementById("loginForm")?.addEventListener("submit",e=>{e.preventDefault();
const email=document.getElementById("email").value,phone=document.getElementById("phone").value;
localStorage.setItem("user",JSON.stringify({email,phone}));
alert("Login successful");window.location.href="index.html";});
document.getElementById("payBtn")?.addEventListener("click",()=>alert("Check your SMS or contact admin for payment."));