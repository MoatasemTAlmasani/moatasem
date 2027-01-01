(function(){
var intro=document.getElementById("intro"),row=intro&&intro.querySelector(".profile-row");
if(!row||intro.querySelector(".net-portrait"))return;
var nodes=[["Cisco",50,7],["FortiGate",87,27],["VPN",87,73],["Active Directory",50,93],["ITIL",13,73],["VLAN",13,27]];
var NS="http://www.w3.org/2000/svg";
var fig=document.createElement("figure");fig.className="net-portrait";fig.dir="ltr";
var svg=document.createElementNS(NS,"svg");svg.setAttribute("viewBox","0 0 100 100");svg.setAttribute("aria-hidden","true");
nodes.forEach(function(n,i){
["wire","packet"].forEach(function(c){
var l=document.createElementNS(NS,"line");
l.setAttribute("x1",50);l.setAttribute("y1",50);l.setAttribute("x2",n[1]);l.setAttribute("y2",n[2]);
l.setAttribute("pathLength",100);l.setAttribute("class",c);l.style.setProperty("--i",i);svg.appendChild(l);
});
});
fig.appendChild(svg);
nodes.forEach(function(n,i){
var s=document.createElement("span");s.className="net-node";s.textContent=n[0];s.setAttribute("aria-hidden","true");
s.style.left=n[1]+"%";s.style.top=n[2]+"%";s.style.setProperty("--i",i);fig.appendChild(s);
});
var photo=document.createElement("div");photo.className="net-photo";
var img=new Image();img.src="/assets/profile.jpg";
img.alt=document.documentElement.lang==="en"?"Moatasem Almasani":"صورة معتصم المسني";
photo.appendChild(img);fig.appendChild(photo);
row.parentNode.insertBefore(fig,row);
intro.classList.add("has-net-portrait");
})();
