const BASE_URL="https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns=document.querySelectorAll(".dropdown select");
const btn=document.querySelector("form button");
const fromcurr=document.querySelector(".from select");
const tocurr=document.querySelector(".to select");
const msg=document.querySelector(".msg");

for(let select of dropdowns){
for(currcode in countrylist){
    let newoption=document.createElement("option");
    newoption.innerText=currcode;
    newoption.value=currcode;
    if(select.name==="from" && currcode==="USD"){
        newoption.selected="selected";
    }
    else if(select.name==="to" && currcode==="INR"){
        newoption.selected="selected";
    }
    select.append(newoption);//adding options to select button we have added
}
select.addEventListener("change",(evt)=>{
    updateflag(evt.target);
});
}
const updateExchangeRate=async()=>{
     let amount=document.querySelector(".amount input");
    let amountval=amount.value;
    if(amountval==="" ||amountval<1){
        amountval=1;
        amount.value="1";
    }
    const URL=`${BASE_URL}/${fromcurr.value.toLowerCase()}.json`;
    let response=await fetch(URL);
    let data=await response.json();
    let rate=data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];//because api ka structure nested hota h
    let finalamount=amountval*rate;
    msg.innerText=`${amountval}${fromcurr.value}=${finalamount}${tocurr.value}`;
}
const updateflag=(element)=>{
    let currcode=element.value;
    let countrycode=countrylist[currcode];
    let newsrc=`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newsrc;
};
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();//prevent all the task
    updateExchangeRate();
   
});

window.addEventListener("load",()=>{
updateExchangeRate();
})
