(function(){
var about=document.getElementById("about");
if(!about||document.querySelector(".tech-marquee"))return;
var items=["Cisco","CCNA","FortiGate","VPN","VLAN","OSPF","EIGRP","Active Directory","Windows Server","Office 365","MikroTik","ITIL","ManageEngine","Linux"];
var box=document.createElement("div");
box.className="tech-marquee";box.dir="ltr";
var track=document.createElement("div");track.className="tech-track";
for(var c=0;c<2;c++){
var ul=document.createElement("ul");
if(c)ul.setAttribute("aria-hidden","true");
items.forEach(function(t){var li=document.createElement("li");li.textContent=t;ul.appendChild(li)});
track.appendChild(ul);
}
box.appendChild(track);
about.parentNode.insertBefore(box,about);
})();
