const base_url="https://api.frankfurter.dev/v1/latest?from=USD&to=INR";
const dropdowns=document.querySelectorAll(".dropdowns select");

let button=document.querySelector("form button");

let fromcur=document.querySelector(".from select");
let tocur=document.querySelector(".to select");
let msg=document.querySelector(".msg");


let updatexchangerate=async ()=>{
     let amount=document.querySelector(".amount input");
    let amtval=amount.value;
    if(amtval==""|| amtval<1){
        amtval=1;
        amount.value=1;
    }
    let url=`https://api.frankfurter.dev/v1/latest?from=${fromcur.value}&to=${tocur.value}`;
    let response = await fetch(url);
    let data= await response.json();
    let rate = data.rates[tocur.value];
    
    let finalamount=amtval*rate;
    msg.innerText=`${amtval} ${fromcur.value}=${finalamount} ${tocur.value}` 
};



const updateflag=(elemnt)=>{
    let currcode=elemnt.value;
    let concode=countryList[currcode];
    let srclink=`https://flagsapi.com/${concode}/flat/64.png`;
    let img=elemnt.parentElement.querySelector("img");
    img.src=srclink;
}



for(let select of dropdowns){
    for( currcode in countryList){
    let newoption=document.createElement("option");
    newoption.innerText=currcode;
    newoption.value=currcode;
    select.append(newoption);

    if(select.name=="fromm" && currcode=="USD"){
        newoption.selected="selected";
    }else if(select.name=="too" && currcode=="INR"){
        newoption.selected="selected";
    }
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    });
}
}

button.addEventListener("click",(evt)=>{
    evt.preventDefault();
    updatexchangerate();
});

window.addEventListener("load",()=>{
    updatexchangerate();
});