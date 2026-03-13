let componentsData = {}

fetch("components.json")
.then(res=>res.json())
.then(data=>{

componentsData=data

let comp1=document.getElementById("comp1")
let comp2=document.getElementById("comp2")

for(let key in data){

let option=document.createElement("option")
option.value=key
option.text=data[key].name

let option2=option.cloneNode(true)

comp1.appendChild(option)
comp2.appendChild(option2)

}

})



function makeList(arr){
return "<ul>"+arr.map(i=>"<li>"+i+"</li>").join("")+"</ul>"
}



function onScanSuccess(decodedText){

let component=componentsData[decodedText]

if(component){

document.getElementById("result").innerHTML=

"<div class='card'>"+
"<h2>"+component.name+"</h2>"+
"<img src='"+component.image+"' width='150'>"+
"<h3>Functions</h3>"+makeList(component.functions)+
"<h3>Applications</h3>"+makeList(component.applications)+
"</div>"

}

}



let scanner=new Html5QrcodeScanner(
"reader",
{fps:10,qrbox:250}
)

scanner.render(onScanSuccess)



function compareComponents(){

let c1=document.getElementById("comp1").value
let c2=document.getElementById("comp2").value

let comp1=componentsData[c1]
let comp2=componentsData[c2]

document.getElementById("compareResult").innerHTML=

"<div class='card'>"+
"<h2>Comparison</h2>"+

"<h3>"+comp1.name+"</h3>"+
makeList(comp1.functions)+

"<h3>"+comp2.name+"</h3>"+
makeList(comp2.functions)+

"</div>"

}



function identifyComponent(){

let file=document.getElementById("imageInput").files[0]

if(!file){
alert("Upload image first")
return
}

let name=file.name.toLowerCase()

let detected=null

if(name.includes("resistor")) detected="resistor"
else if(name.includes("capacitor")) detected="capacitor"
else if(name.includes("led")) detected="led"
else if(name.includes("arduino")) detected="arduino"
else if(name.includes("555")) detected="timer555"

if(!detected){
alert("Component not recognized")
return
}

let component=componentsData[detected]

document.getElementById("aiResult").innerHTML=

"<div class='card'>"+
"<h2>AI Identified: "+component.name+"</h2>"+
"<img src='"+component.image+"' width='150'>"+
makeList(component.functions)+
"</div>"

}



function calculateResistor(){

let band1=document.getElementById("band1").value
let band2=document.getElementById("band2").value
let multiplier=document.getElementById("multiplier").value

let resistance=((band1*10)+parseInt(band2))*multiplier

let value=resistance

if(resistance>=1000000)
value=(resistance/1000000)+" MΩ"

else if(resistance>=1000)
value=(resistance/1000)+" KΩ"

else
value=resistance+" Ω"

document.getElementById("resistorResult").innerHTML="Resistance: "+value

}