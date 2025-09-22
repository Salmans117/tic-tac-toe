// let smallImages = document.getElementsByClassName("oldImg");

// for(let i=0;i<smallImages.length;i++)
// {
//     smallImages[i].src="assets/spiderman_img.png";
//     console.log(`Value of image Node. ${i} is changed`);
// }

console.dir(document.querySelector("h1"));

console.dir(document.querySelector("#description"));

console.dir(document.querySelector(".oldImg"));

console.dir(document.querySelector("div a"));

console.dir(document.querySelectorAll("div a"));

let para=document.querySelector('p');

console.log(para.innerHTML);
console.log(para.innerText);
console.log(para.textContent);


//Text Manipulation
// para.innerHTML="abc";
// 'abc'
// para.innerHTML;
// 'abc'
// para.innerHTML="HI I am Peter PArker";
// 'HI I am Peter PArker'
// para.innerHTML="HI I am <b>Peter PArker</b>";
// 'HI I am <b>Peter PArker</b>'
// para.textContent="HI I am <b>Peter PArker</b>";
// 'HI I am <b>Peter PArker</b>'
// para.innerHTML="HI I am <b>Peter PArker</b>";
// 'HI I am <b>Peter PArker</b>'
// let heading=document.querySelector('h1');
// undefined
// heading.innertext;
// undefined
// heading.Innertext;
// undefined
// let heading = document.querySelector('h1');
// undefined
// heading.innerText;
// 'Spider Man'
// heading.innerText="<u>SpiderMan</u>";
// '<u>SpiderMan</u>'
// heading.innerHTML="<u>SpiderMan</u>";
// '<u>SpiderMan</u>'
// heading.innerHTML=`<u>${heading.innerText}</u>`;
// '<u>Spider Man</u>'
// heading.innerHTML=`<u>${heading.textContent}</u>`;
// '<u>Spider Man</u>'



//GET ATTRUBUTE  and SET ATTRIBUTE
// let img=document.querySelector('img');
// undefined
// img
// <img src=​"assets/​spiderman_img.png" id=​"mainImg">​
// img.getAttribute('id');
// 'mainImg'
// img.setAttribute('id','spidermanimg');
// undefined
// img.setAttribute('src','assets/creation_3.jpeg');
// undefined
// img.getAttribute('class');
// null
// img.setAttribute('class','images');
// undefined
// img.getAttribute('class');
// 'images'


//MANIPULATING STYLE
// let img=document.querySelector('img');
// undefined
// console.dir(img);
// VM1689:1 img#mainImgaccessKey: ""align: ""alt: ""ariaActiveDescendantElement: nullariaAtomic: nullariaAutoComplete: nullariaBrailleLabel: nullariaBrailleRoleDescription: nullariaBusy: nullariaChecked: nullariaColCount: nullariaColIndex: nullariaColIndexText: nullariaColSpan: nullariaControlsElements: nullariaCurrent: nullariaDescribedByElements: nullariaDescription: nullariaDetailsElements: nullariaDisabled: nullariaErrorMessageElements: nullariaExpanded: nullariaFlowToElements: nullariaHasPopup: nullariaHidden: nullariaInvalid: nullariaKeyShortcuts: nullariaLabel: nullariaLabelledByElements: nullariaLevel: nullariaLive: nullariaModal: nullariaMultiLine: nullariaMultiSelectable: nullariaOrientation: nullariaPlaceholder: nullariaPosInSet: nullariaPressed: nullariaReadOnly: nullariaRelevant: nullariaRequired: nullariaRoleDescription: nullariaRowCount: nullariaRowIndex: nullariaRowIndexText: nullariaRowSpan: nullariaSelected: nullariaSetSize: nullariaSort: nullariaValueMax: nullariaValueMin: nullariaValueNow: nullariaValueText: nullassignedSlot: nullattributeStyleMap: StylePropertyMap {size: 0}attributes: NamedNodeMap {0: src, 1: id, src: src, id: id, length: 2}attributionSrc: ""autocapitalize: ""autofocus: falsebaseURI: "file:///C:/Users/salma/OneDrive/Documents/study/Apna%20College/JS/DOM/index.html"border: ""browsingTopics: falsechildElementCount: 0childNodes: NodeList []children: HTMLCollection []classList: DOMTokenList [value: '']className: ""clientHeight: 74clientLeft: 0clientTop: 0clientWidth: 56complete: truecontentEditable: "inherit"crossOrigin: nullcurrentCSSZoom: 1currentSrc: "file:///C:/Users/salma/OneDrive/Documents/study/Apna%20College/JS/DOM/assets/spiderman_img.png"dataset: DOMStringMap {}decoding: "auto"dir: ""draggable: trueeditContext: nullelementTiming: ""enterKeyHint: ""fetchPriority: "auto"firstChild: nullfirstElementChild: nullheight: 74hidden: falsehspace: 0id: "mainImg"inert: falseinnerHTML: ""innerText: ""inputMode: ""isConnected: trueisContentEditable: falseisMap: falselang: ""lastChild: nulllastElementChild: nullloading: "auto"localName: "img"longDesc: ""lowsrc: ""name: ""namespaceURI: "http://www.w3.org/1999/xhtml"naturalHeight: 362naturalWidth: 272nextElementSibling: h2nextSibling: textnodeName: "IMG"nodeType: 1nodeValue: nullnonce: ""offsetHeight: 74offsetLeft: 8offsetParent: bodyoffsetTop: 115offsetWidth: 56onabort: nullonanimationend: nullonanimationiteration: nullonanimationstart: nullonauxclick: nullonbeforecopy: nullonbeforecut: nullonbeforeinput: nullonbeforematch: nullonbeforepaste: nullonbeforetoggle: nullonbeforexrselect: nullonblur: nulloncancel: nulloncanplay: nulloncanplaythrough: nullonchange: nullonclick: nullonclose: nulloncommand: nulloncontentvisibilityautostatechange: nulloncontextlost: nulloncontextmenu: nulloncontextrestored: nulloncopy: nulloncuechange: nulloncut: nullondblclick: nullondrag: nullondragend: nullondragenter: nullondragleave: nullondragover: nullondragstart: nullondrop: nullondurationchange: nullonemptied: nullonended: nullonerror: nullonfocus: nullonformdata: nullonfullscreenchange: nullonfullscreenerror: nullongotpointercapture: nulloninput: nulloninvalid: nullonkeydown: nullonkeypress: nullonkeyup: nullonload: nullonloadeddata: nullonloadedmetadata: nullonloadstart: nullonlostpointercapture: nullonmousedown: nullonmouseenter: nullonmouseleave: nullonmousemove: nullonmouseout: nullonmouseover: nullonmouseup: nullonmousewheel: nullonpaste: nullonpause: nullonplay: nullonplaying: nullonpointercancel: nullonpointerdown: nullonpointerenter: nullonpointerleave: nullonpointermove: nullonpointerout: nullonpointerover: nullonpointerrawupdate: nullonpointerup: nullonprogress: nullonratechange: nullonreset: nullonresize: nullonscroll: nullonscrollend: nullonscrollsnapchange: nullonscrollsnapchanging: nullonsearch: nullonsecuritypolicyviolation: nullonseeked: nullonseeking: nullonselect: nullonselectionchange: nullonselectstart: nullonslotchange: nullonstalled: nullonsubmit: nullonsuspend: nullontimeupdate: nullontoggle: nullontouchcancel: nullontouchend: nullontouchmove: nullontouchstart: nullontransitioncancel: nullontransitionend: nullontransitionrun: nullontransitionstart: nullonvolumechange: nullonwaiting: nullonwebkitanimationend: nullonwebkitanimationiteration: nullonwebkitanimationstart: nullonwebkitfullscreenchange: nullonwebkitfullscreenerror: nullonwebkittransitionend: nullonwheel: nullouterHTML: "<img src=\"assets/spiderman_img.png\" id=\"mainImg\">"outerText: ""ownerDocument: documentparentElement: bodyparentNode: bodypart: DOMTokenList [value: '']popover: nullprefix: nullpreviousElementSibling: h1previousSibling: textreferrerPolicy: ""role: nullscrollHeight: 74scrollLeft: 0scrollTop: 0scrollWidth: 56shadowRoot: nullsharedStorageWritable: falsesizes: ""slot: ""spellcheck: truesrc: "file:///C:/Users/salma/OneDrive/Documents/study/Apna%20College/JS/DOM/assets/spiderman_img.png"srcset: ""style: CSSStyleDeclaration {accentColor: '', additiveSymbols: '', alignContent: '', alignItems: '', alignSelf: '', …}tabIndex: -1tagName: "IMG"textContent: ""title: ""translate: trueuseMap: ""virtualKeyboardPolicy: ""vspace: 0width: 56writingSuggestions: "true"x: 10y: 143[[Prototype]]: HTMLImageElement
// undefined
// img.style
// CSSStyleDeclaration {accentColor: '', additiveSymbols: '', alignContent: '', alignItems: '', alignSelf: '', …}
// let heading=document.querySelector('h1');
// undefined
// heading.style
// CSSStyleDeclaration {accentColor: '', additiveSymbols: '', alignContent: '', alignItems: '', alignSelf: '', …}
// heading.style.color='purple';
// 'purple'
// heading.style.backgroundColor='yellow';
// 'yellow'


let links=document  .querySelectorAll(".box a");

for(let i=0;i<links.length;i++)
{
    links[i].style.color="green";
}

//MANIPULATING STYLE USING CLASSLIST
// let heading = document.querySelector('h1');
// undefined
// heading.classList.add('green');
// undefined
// heading.classList.add('underline');
// undefined
// heading.classList.remove('underline');
// undefined
// heading.setAttribute('class','underline');
// undefined
// heading.classList;
// DOMTokenList ['underline', value: 'underline']0: "underline"length: 1value: "underline"[[Prototype]]: DOMTokenList
// heading.classList.contains('underline');
// true
// heading.classList.toggle('underline');
// false
// heading.classList.toggle('underline');
// true
// heading.classList.toggle('green');
// true


// let h4 = document.querySelector('h4');
// undefined
// h4.parentElement;
// <div class=​"box yellowbg">​…​</div>​<h4>​Publication Info​</h4>​<ul>​…​</ul>​</div>​
// h4.children
// HTMLCollection []length: 0[[Prototype]]: HTMLCollection
// let box = document.querySelector('.box');
// undefined
// box.children;
// HTMLCollection(2) [h4, ul]0: h41: ullength: 2[[Prototype]]: HTMLCollection
// box.childElementCount;
// 2
// let ul=document.querySelector('ul');
// undefined
// ul.parentElement
// <div class=​"box yellowbg">​…​</div>​
// ul.childElementCount;
// 3
// ul.children[2].nextElementSibling;
// null
// ul.children[1].nextElementSibling;
// <li>​::marker​" Created by "<ul>​…​</ul>​</li>​
// ul.children[1].previousElementSibling;
// <li>​…​</li>​

// ul.children[1].previousElementSibling.style.color="blue";
// 'blue'
// ul.children[1].previousElementSibling.style.color="red";
// 'red'
// let img = document.querySelector('img');
// undefined
// img.previousElementSibling;
// <h1>​Spider Man​</h1>​
// img.previousElementSibling.style;
// CSSStyleDeclaration {accentColor: '', additiveSymbols: '', alignContent: '', alignItems: '', alignSelf: '', …}
// img.previousElementSibling.style.color="green";
// 'green'


// document.createElement('p');
// <p>​</p>​
// let newP = document.createElement('p');
// undefined
// console.dir(newP);
// VM3924:1 p
// undefined
// newP.innerText="Hi, I am new p";
// 'Hi, I am new p'
// console.dir(newP);
// undefined
// let body = document.querySelector('body');
// undefined
// body.appendChild(newP);
// <p>​Hi, I am new p​</p>​
// let box = document.querySelector('.box');
// undefined
// box.appendChild(newP);
// <p>​Hi, I am new p​</p>​
// let btn = document.createElement('button');
// undefined
// console.dir(btn);
// VM4574:1 button
// undefined
// btn.innerText = "click me";
// 'click me'
// box.appendChild(btn);
// <button>​click me​</button>​
// newP.append("this is new text");
// undefined
// newP.attend(btn);
// newP.append(btn);
// undefined
// box.prepend(newP);

// let btn = document.createElement('button');
// undefined
// btn.innerHTML = "NEW BUTTON";
// 'NEW BUTTON'
// let p = document.querySelector('p');
// undefined
// p
// <p>​…​</p>​
// p.insertAdjacentElement('beforebegin',btn);
// <button>​NEW BUTTON​</button>​
// p.insertAdjacentElement('afterbegin',btn);
// <button>​NEW BUTTON​</button>​
// p.insertAdjacentElement('beforeend',btn);
// <button>​NEW BUTTON​</button>​
// p.insertAdjacentElement('afterend',btn);
// <button>​NEW BUTTON​</button>​

// let body = document.querySelector('body');
// undefined
// body.removeChild(btn);
// <button>​NEW BUTTON​</button>​
// p.insertAdjacentElement('afterend',btn);
// <button>​NEW BUTTON​</button>​
// btn remove();
// btn.remove();
// undefined
// p.remove();
// // undefined

// let div = document.createElement('div');
// undefined
// let body = document.querySelector('body');
// undefined
// body.appendChild(div);
// <div>​</div>​
// let p = document.createElement('p');
// undefined
// p.innerText="Hey I'm Red";
// "Hey I'm Red"
// div.appendChild(p);
// <p>​Hey I'm Red​</p>​
// p.style.color="red";
// 'red'
// let h3 = document.createElement('h3');
// undefined
// h3.innerText="I'm blue h3";
// "I'm blue h3"
// div.appendChild(h3);
// <h3>​I'm blue h3​</h3>​
// let innerdiv = document.createElement('div');
// undefined
// h3.style.color="blue";
// 'blue'
// div.appendChild(innerdiv);
// <div>​</div>​
// let h1 = document.createElement('h1');
// undefined
// let innerP = document.createElement('p');
// undefined
// div.appendChild(innerP,h1);
// <p>​</p>​
// innerP.inerText="I'm in a div";
// "I'm in a div"
// div.appendChild(innerP);
// <p>​</p>​
// innerP.innerText="I'm in a div";
// "I'm in a div"
// h1.innerText="ME TOO";
// 'ME TOO'
// innerdiv.appendChild(h1);
// <h1>​ME TOO​</h1>​