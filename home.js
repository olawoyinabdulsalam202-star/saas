 const tabs = document.querySelectorAll(".tab");
const courses = document.querySelectorAll(".course-card");

tabs.forEach(tab=>{
 tab.addEventListener("click",()=>{
   tabs.forEach(t=>t.classList.remove("active"));
   tab.classList.add("active");

   const cat = tab.dataset.category;

   courses.forEach(course=>{
     if(cat==="all" || course.dataset.category === cat){
       course.style.display = "block";
     } else {
       course.style.display = "none";
     }
   });
 });
});
document.getElementById("goLearning").onclick = ()=>location.href="learning.html";
document.getElementById("goCart").onclick = ()=>location.href="cart.html";
document.getElementById("goWishlist").onclick = ()=>location.href="wishlist.html";
document.getElementById("goTeach").onclick = ()=>location.href="teach.html";

document.getElementById("goNotify").onclick = ()=>location.href="notifications.html";
document.getElementById("goMessages").onclick = ()=>location.href="messages.html";

document.getElementById("goSettings").onclick = ()=>location.href="setting.html";
document.getElementById("goPayments").onclick = ()=>location.href="payments.html";
document.getElementById("goSubs").onclick = ()=>location.href="subscriptions.html";
document.getElementById("logoutBtn").onclick = ()=>location.href="logout.html";
document.getElementById("profileBtn").addEventListener("click", function(){
    const menu = document.getElementById("profileMenu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
});

document.addEventListener("click", function(e){
    if(!e.target.closest("#profileBtn") && !e.target.closest("#profileMenu")){
        document.getElementById("profileMenu").style.display="none";
    }
});
if(localStorage.getItem("lmsLoggedIn")!=="true"){
   location.href="login.html";
}


const user = JSON.parse(localStorage.getItem("lmsUser"));
if(user){
   document.querySelector(".profile-icon").innerText =
      user.name.split(" ").map(n=>n[0]).join("").toUpperCase();

   document.getElementById("userName") && (document.getElementById("userName").innerText = user.name);
   document.getElementById("userEmail") && (document.getElementById("userEmail").innerText = user.email);
}