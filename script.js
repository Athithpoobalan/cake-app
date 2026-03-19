```javascript
let total = 0;

// quantity
function changeQty(btn,val){
let box = btn.parentElement;
let qty = box.querySelector(".qty");
let num = parseInt(qty.innerText);

num += val;
if(num<1) num=1;

qty.innerText = num;

let card = box.parentElement;
let name = card.querySelector("h3").innerText;
let link = card.querySelector(".order-link");

link.href = "payment.html?cake="+name+"&qty="+num;
}

// add to cart
function addToCart(btn){
let card = btn.parentElement;
let price = parseInt(card.querySelector(".price").dataset.price);
let qty = parseInt(card.querySelector(".qty").innerText);

total += price * qty;

document.getElementById("total").innerText = total;
}

// search
document.querySelector(".search").addEventListener("keyup",function(){
let val=this.value.toLowerCase();
document.querySelectorAll(".card").forEach(card=>{
card.style.display = card.innerText.toLowerCase().includes(val)?"block":"none";
});
});
```
