/*! morphdom (MIT) © Patrick Steele-Idem · https://github.com/patrick-steele-idem/morphdom */
/* baaskaraa.com site runtime · renders the approved prototype inside Squarespace · b with me
   Built by tools/build.js from the prototype (Main.dc.html) into site/bk-app.js. Do not edit it by hand.
   site/bk-site.js is a small hand-written loader: it forwards to the GitHub Pages copy of bk-app.js (live 1-2 min after a push, no CDN purge), falling back to jsDelivr.
   Loader on a Squarespace page (Code block):
     <div id="bk-app" data-page="home"></div><script src="https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/site/bk-site.js"></script>
   data-page: home | now | the-artist | artworks | awaken | archive | engage | live
   data-home: address of the full home page (optional; default = HOME below) */
(function () {
  'use strict';
  if (window.__bkSite) return; window.__bkSite = true;
  /* favicon: the selected logo file (assets/favicon, made from baaskaraa_logo_gold_transparent.png) */
  (function () {
    try {
      var b = 'https://baaskaraa.github.io/baaskaraa-site/assets/favicon/', h = document.head;
      var old = h.querySelectorAll('link[rel~="icon"], link[rel="apple-touch-icon"]');
      for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
      [['icon', 'favicon-32.png', '32x32'], ['icon', 'icon-192.png', '192x192'], ['apple-touch-icon', 'apple-touch-icon.png', '180x180']].forEach(function (f) {
        var l = document.createElement('link'); l.rel = f[0]; l.type = 'image/png'; l.sizes = f[2]; l.href = b + f[1]; h.appendChild(l);
      });
    } catch (e) {}
  })();
  var morphdom = (function(){var module={exports:{}},exports=module.exports;(function(global,factory){typeof exports==="object"&&typeof module!=="undefined"?module.exports=factory():typeof define==="function"&&define.amd?define(factory):(global=global||self,global.morphdom=factory())})(this,function(){"use strict";var DOCUMENT_FRAGMENT_NODE=11;function morphAttrs(fromNode,toNode){var toNodeAttrs=toNode.attributes;var attr;var attrName;var attrNamespaceURI;var attrValue;var fromValue;if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE||fromNode.nodeType===DOCUMENT_FRAGMENT_NODE){return}for(var i=toNodeAttrs.length-1;i>=0;i--){attr=toNodeAttrs[i];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;attrValue=attr.value;if(attrNamespaceURI){attrName=attr.localName||attrName;fromValue=fromNode.getAttributeNS(attrNamespaceURI,attrName);if(fromValue!==attrValue){if(attr.prefix==="xmlns"){attrName=attr.name}fromNode.setAttributeNS(attrNamespaceURI,attrName,attrValue)}}else{fromValue=fromNode.getAttribute(attrName);if(fromValue!==attrValue){fromNode.setAttribute(attrName,attrValue)}}}var fromNodeAttrs=fromNode.attributes;for(var d=fromNodeAttrs.length-1;d>=0;d--){attr=fromNodeAttrs[d];attrName=attr.name;attrNamespaceURI=attr.namespaceURI;if(attrNamespaceURI){attrName=attr.localName||attrName;if(!toNode.hasAttributeNS(attrNamespaceURI,attrName)){fromNode.removeAttributeNS(attrNamespaceURI,attrName)}}else{if(!toNode.hasAttribute(attrName)){fromNode.removeAttribute(attrName)}}}}var range;var NS_XHTML="http://www.w3.org/1999/xhtml";var doc=typeof document==="undefined"?undefined:document;var HAS_TEMPLATE_SUPPORT=!!doc&&"content"in doc.createElement("template");var HAS_RANGE_SUPPORT=!!doc&&doc.createRange&&"createContextualFragment"in doc.createRange();function createFragmentFromTemplate(str){var template=doc.createElement("template");template.innerHTML=str;return template.content.childNodes[0]}function createFragmentFromRange(str){if(!range){range=doc.createRange();range.selectNode(doc.body)}var fragment=range.createContextualFragment(str);return fragment.childNodes[0]}function createFragmentFromWrap(str){var fragment=doc.createElement("body");fragment.innerHTML=str;return fragment.childNodes[0]}function toElement(str){str=str.trim();if(HAS_TEMPLATE_SUPPORT){return createFragmentFromTemplate(str)}else if(HAS_RANGE_SUPPORT){return createFragmentFromRange(str)}return createFragmentFromWrap(str)}function compareNodeNames(fromEl,toEl){var fromNodeName=fromEl.nodeName;var toNodeName=toEl.nodeName;var fromCodeStart,toCodeStart;if(fromNodeName===toNodeName){return true}fromCodeStart=fromNodeName.charCodeAt(0);toCodeStart=toNodeName.charCodeAt(0);if(fromCodeStart<=90&&toCodeStart>=97){return fromNodeName===toNodeName.toUpperCase()}else if(toCodeStart<=90&&fromCodeStart>=97){return toNodeName===fromNodeName.toUpperCase()}else{return false}}function createElementNS(name,namespaceURI){return!namespaceURI||namespaceURI===NS_XHTML?doc.createElement(name):doc.createElementNS(namespaceURI,name)}function moveChildren(fromEl,toEl){var curChild=fromEl.firstChild;while(curChild){var nextChild=curChild.nextSibling;toEl.appendChild(curChild);curChild=nextChild}return toEl}function syncBooleanAttrProp(fromEl,toEl,name){if(fromEl[name]!==toEl[name]){fromEl[name]=toEl[name];if(fromEl[name]){fromEl.setAttribute(name,"")}else{fromEl.removeAttribute(name)}}}var specialElHandlers={OPTION:function(fromEl,toEl){var parentNode=fromEl.parentNode;if(parentNode){var parentName=parentNode.nodeName.toUpperCase();if(parentName==="OPTGROUP"){parentNode=parentNode.parentNode;parentName=parentNode&&parentNode.nodeName.toUpperCase()}if(parentName==="SELECT"&&!parentNode.hasAttribute("multiple")){if(fromEl.hasAttribute("selected")&&!toEl.selected){fromEl.setAttribute("selected","selected");fromEl.removeAttribute("selected")}parentNode.selectedIndex=-1}}syncBooleanAttrProp(fromEl,toEl,"selected")},INPUT:function(fromEl,toEl){syncBooleanAttrProp(fromEl,toEl,"checked");syncBooleanAttrProp(fromEl,toEl,"disabled");if(fromEl.value!==toEl.value){fromEl.value=toEl.value}if(!toEl.hasAttribute("value")){fromEl.removeAttribute("value")}},TEXTAREA:function(fromEl,toEl){var newValue=toEl.value;if(fromEl.value!==newValue){fromEl.value=newValue}var firstChild=fromEl.firstChild;if(firstChild){var oldValue=firstChild.nodeValue;if(oldValue==newValue||!newValue&&oldValue==fromEl.placeholder){return}firstChild.nodeValue=newValue}},SELECT:function(fromEl,toEl){if(!toEl.hasAttribute("multiple")){var selectedIndex=-1;var i=0;var curChild=fromEl.firstChild;var optgroup;var nodeName;while(curChild){nodeName=curChild.nodeName&&curChild.nodeName.toUpperCase();if(nodeName==="OPTGROUP"){optgroup=curChild;curChild=optgroup.firstChild;if(!curChild){curChild=optgroup.nextSibling;optgroup=null}}else{if(nodeName==="OPTION"){if(curChild.hasAttribute("selected")){selectedIndex=i;break}i++}curChild=curChild.nextSibling;if(!curChild&&optgroup){curChild=optgroup.nextSibling;optgroup=null}}}fromEl.selectedIndex=selectedIndex}}};var ELEMENT_NODE=1;var DOCUMENT_FRAGMENT_NODE$1=11;var TEXT_NODE=3;var COMMENT_NODE=8;function noop(){}function defaultGetNodeKey(node){if(node){return node.getAttribute&&node.getAttribute("id")||node.id}}function morphdomFactory(morphAttrs){return function morphdom(fromNode,toNode,options){if(!options){options={}}if(typeof toNode==="string"){if(fromNode.nodeName==="#document"||fromNode.nodeName==="HTML"){var toNodeHtml=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeHtml}else if(fromNode.nodeName==="BODY"){var toNodeBody=toNode;toNode=doc.createElement("html");toNode.innerHTML=toNodeBody;var bodyElement=toNode.querySelector("body");if(bodyElement){toNode=bodyElement}}else{toNode=toElement(toNode)}}else if(toNode.nodeType===DOCUMENT_FRAGMENT_NODE$1){toNode=toNode.firstElementChild}var getNodeKey=options.getNodeKey||defaultGetNodeKey;var onBeforeNodeAdded=options.onBeforeNodeAdded||noop;var onNodeAdded=options.onNodeAdded||noop;var onBeforeElUpdated=options.onBeforeElUpdated||noop;var onElUpdated=options.onElUpdated||noop;var onBeforeNodeDiscarded=options.onBeforeNodeDiscarded||noop;var onNodeDiscarded=options.onNodeDiscarded||noop;var onBeforeElChildrenUpdated=options.onBeforeElChildrenUpdated||noop;var skipFromChildren=options.skipFromChildren||noop;var addChild=options.addChild||function(parent,child){return parent.appendChild(child)};var childrenOnly=options.childrenOnly===true;var fromNodesLookup=Object.create(null);var keyedRemovalList=[];function addKeyedRemoval(key){keyedRemovalList.push(key)}function walkDiscardedChildNodes(node,skipKeyedNodes){if(node.nodeType===ELEMENT_NODE){var curChild=node.firstChild;while(curChild){var key=undefined;if(skipKeyedNodes&&(key=getNodeKey(curChild))){addKeyedRemoval(key)}else{onNodeDiscarded(curChild);if(curChild.firstChild){walkDiscardedChildNodes(curChild,skipKeyedNodes)}}curChild=curChild.nextSibling}}}function removeNode(node,parentNode,skipKeyedNodes){if(onBeforeNodeDiscarded(node)===false){return}if(parentNode){parentNode.removeChild(node)}onNodeDiscarded(node);walkDiscardedChildNodes(node,skipKeyedNodes)}function indexTree(node){if(node.nodeType===ELEMENT_NODE||node.nodeType===DOCUMENT_FRAGMENT_NODE$1){var curChild=node.firstChild;while(curChild){var key=getNodeKey(curChild);if(key){fromNodesLookup[key]=curChild}indexTree(curChild);curChild=curChild.nextSibling}}}indexTree(fromNode);function handleNodeAdded(el){onNodeAdded(el);var curChild=el.firstChild;while(curChild){var nextSibling=curChild.nextSibling;var key=getNodeKey(curChild);if(key){var unmatchedFromEl=fromNodesLookup[key];if(unmatchedFromEl&&compareNodeNames(curChild,unmatchedFromEl)){curChild.parentNode.replaceChild(unmatchedFromEl,curChild);morphEl(unmatchedFromEl,curChild)}else{handleNodeAdded(curChild)}}else{handleNodeAdded(curChild)}curChild=nextSibling}}function cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey){while(curFromNodeChild){var fromNextSibling=curFromNodeChild.nextSibling;if(curFromNodeKey=getNodeKey(curFromNodeChild)){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}}function morphEl(fromEl,toEl,childrenOnly){var toElKey=getNodeKey(toEl);if(toElKey){delete fromNodesLookup[toElKey]}if(!childrenOnly){var beforeUpdateResult=onBeforeElUpdated(fromEl,toEl);if(beforeUpdateResult===false){return}else if(beforeUpdateResult instanceof HTMLElement){fromEl=beforeUpdateResult;indexTree(fromEl)}morphAttrs(fromEl,toEl);onElUpdated(fromEl);if(onBeforeElChildrenUpdated(fromEl,toEl)===false){return}}if(fromEl.nodeName!=="TEXTAREA"){morphChildren(fromEl,toEl)}else{specialElHandlers.TEXTAREA(fromEl,toEl)}}function morphChildren(fromEl,toEl){var skipFrom=skipFromChildren(fromEl,toEl);var curToNodeChild=toEl.firstChild;var curFromNodeChild=fromEl.firstChild;var curToNodeKey;var curFromNodeKey;var fromNextSibling;var toNextSibling;var matchingFromEl;outer:while(curToNodeChild){toNextSibling=curToNodeChild.nextSibling;curToNodeKey=getNodeKey(curToNodeChild);while(!skipFrom&&curFromNodeChild){fromNextSibling=curFromNodeChild.nextSibling;if(curToNodeChild.isSameNode&&curToNodeChild.isSameNode(curFromNodeChild)){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}curFromNodeKey=getNodeKey(curFromNodeChild);var curFromNodeType=curFromNodeChild.nodeType;var isCompatible=undefined;if(curFromNodeType===curToNodeChild.nodeType){if(curFromNodeType===ELEMENT_NODE){if(curToNodeKey){if(curToNodeKey!==curFromNodeKey){if(matchingFromEl=fromNodesLookup[curToNodeKey]){if(fromNextSibling===matchingFromEl){isCompatible=false}else{fromEl.insertBefore(matchingFromEl,curFromNodeChild);if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=matchingFromEl;curFromNodeKey=getNodeKey(curFromNodeChild)}}else{isCompatible=false}}}else if(curFromNodeKey){isCompatible=false}isCompatible=isCompatible!==false&&compareNodeNames(curFromNodeChild,curToNodeChild);if(isCompatible){morphEl(curFromNodeChild,curToNodeChild)}}else if(curFromNodeType===TEXT_NODE||curFromNodeType==COMMENT_NODE){isCompatible=true;if(curFromNodeChild.nodeValue!==curToNodeChild.nodeValue){curFromNodeChild.nodeValue=curToNodeChild.nodeValue}}}if(isCompatible){curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling;continue outer}if(curFromNodeKey){addKeyedRemoval(curFromNodeKey)}else{removeNode(curFromNodeChild,fromEl,true)}curFromNodeChild=fromNextSibling}if(curToNodeKey&&(matchingFromEl=fromNodesLookup[curToNodeKey])&&compareNodeNames(matchingFromEl,curToNodeChild)){if(!skipFrom){addChild(fromEl,matchingFromEl)}morphEl(matchingFromEl,curToNodeChild)}else{var onBeforeNodeAddedResult=onBeforeNodeAdded(curToNodeChild);if(onBeforeNodeAddedResult!==false){if(onBeforeNodeAddedResult){curToNodeChild=onBeforeNodeAddedResult}if(curToNodeChild.actualize){curToNodeChild=curToNodeChild.actualize(fromEl.ownerDocument||doc)}addChild(fromEl,curToNodeChild);handleNodeAdded(curToNodeChild)}}curToNodeChild=toNextSibling;curFromNodeChild=fromNextSibling}cleanupFromEl(fromEl,curFromNodeChild,curFromNodeKey);var specialElHandler=specialElHandlers[fromEl.nodeName];if(specialElHandler){specialElHandler(fromEl,toEl)}}var morphedNode=fromNode;var morphedNodeType=morphedNode.nodeType;var toNodeType=toNode.nodeType;if(!childrenOnly){if(morphedNodeType===ELEMENT_NODE){if(toNodeType===ELEMENT_NODE){if(!compareNodeNames(fromNode,toNode)){onNodeDiscarded(fromNode);morphedNode=moveChildren(fromNode,createElementNS(toNode.nodeName,toNode.namespaceURI))}}else{morphedNode=toNode}}else if(morphedNodeType===TEXT_NODE||morphedNodeType===COMMENT_NODE){if(toNodeType===morphedNodeType){if(morphedNode.nodeValue!==toNode.nodeValue){morphedNode.nodeValue=toNode.nodeValue}return morphedNode}else{morphedNode=toNode}}}if(morphedNode===toNode){onNodeDiscarded(fromNode)}else{if(toNode.isSameNode&&toNode.isSameNode(morphedNode)){return}morphEl(morphedNode,toNode,childrenOnly);if(keyedRemovalList){for(var i=0,len=keyedRemovalList.length;i<len;i++){var elToRemove=fromNodesLookup[keyedRemovalList[i]];if(elToRemove){removeNode(elToRemove,elToRemove.parentNode,false)}}}}if(!childrenOnly&&morphedNode!==fromNode&&fromNode.parentNode){if(morphedNode.actualize){morphedNode=morphedNode.actualize(fromNode.ownerDocument||doc)}fromNode.parentNode.replaceChild(morphedNode,fromNode)}return morphedNode}}var morphdom=morphdomFactory(morphAttrs);return morphdom});;return module.exports})();
  var TEMPLATE = "\n<div style=\"width: 100%; background: #1A1A1D; color: #F5F5F0\">\n\n\n<!-- NAV -->\n<header style=\"position: sticky; top: 0; z-index: 50; background: rgba(26,26,29,0.94); border-bottom: 1px solid #2D2D2D; transition: transform 0.35s ease; transform: {{navShift}}\">\n<nav aria-label=\"Main\" class=\"navbar\" style=\"max-width: 1280px; margin: 0 auto; padding: 12px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 28px\">\n<a href=\"#top\" data-bk-home=\"\" onClick=\"{{navDraw}}\" onMouseEnter=\"{{navDraw}}\" style=\"display: flex; align-items: center; gap: 10px; text-decoration: none; color: #F5F5F0\">\n<svg class=\"navlogo navmark\" viewBox=\"0 0 422 600\" aria-hidden=\"true\" style=\"height: 32px; width: auto; display: block; overflow: visible\"><path d=\"M42,41 L42.0,389.0 L42.6,396.3 L43.5,403.5 L44.7,410.7 L46.1,417.8 L47.8,424.8 L49.8,431.7 L52.1,438.6 L54.6,445.3 L57.3,451.9 L60.3,458.3 L63.6,464.7 L67.1,470.9 L70.8,476.9 L74.7,482.8 L78.9,488.4 L83.3,494.0 L87.8,499.3 L92.6,504.4 L97.5,509.3 L102.6,514.0 L107.9,518.5 L113.4,522.8 L118.9,526.9 L124.7,530.7 L130.5,534.3 L136.5,537.6 L142.6,540.7 L148.8,543.5 L155.1,546.1 L161.4,548.5 L167.9,550.6 L174.3,552.4 L180.9,554.0 L187.4,555.3 L194.1,556.3 L200.7,557.1 L207.3,557.6 L213.9,557.9 L220.5,557.9 L227.1,557.6 L233.7,557.1 L240.2,556.4 L246.7,555.3 L253.1,554.1 L259.4,552.6 L265.6,550.8 L271.8,548.8 L277.8,546.6 L283.8,544.2 L289.6,541.5 L295.3,538.6 L300.9,535.5 L306.3,532.2 L311.6,528.7 L316.7,525.0 L321.7,521.1 L326.5,517.0 L331.1,512.8 L335.5,508.3 L339.8,503.8 L343.8,499.1 L347.7,494.2 L351.3,489.2 L354.8,484.1 L358.0,478.9 L361.0,473.6 L363.8,468.1 L366.4,462.6 L368.7,457.0 L370.8,451.3 L372.7,445.6 L374.4,439.8 L375.8,434.0 L377.0,428.1 L378.0,422.2 L378.7,416.3 L379.2,410.4 L379.4,404.5 L379.5,398.6 L379.3,392.8 L378.8,386.9 L378.2,381.1 L377.3,375.4 L376.2,369.7 L374.9,364.1 L373.3,358.5 L371.6,353.0 L369.6,347.6 L367.5,342.4 L365.1,337.2 L362.6,332.1 L359.8,327.2 L356.9,322.3 L353.8,317.6 L350.5,313.1 L347.1,308.7 L343.5,304.4 L339.8,300.3 L335.9,296.4 L331.9,292.6 L327.7,289.1 L323.4,285.6 L319.0,282.4 L314.5,279.4 L309.9,276.5 L305.2,273.8 L300.4,271.4 L295.6,269.1 L290.6,267.0 L285.6,265.1 L280.6,263.5 L275.5,262.0 L270.4,260.7 L265.2,259.7 L260.1,258.8 L254.9,258.2 L249.7,257.7 L244.5,257.5 L239.4,257.5 L234.2,257.6 L229.1,258.0 L224.0,258.6 L219.0,259.4 L214.0,260.3 L209.1,261.5 L204.2,262.8 L199.4,264.3 L194.7,266.0 L190.1,267.9 L185.5,270.0 L181.1,272.2 L176.8,274.6 L172.6,277.1 L168.5,279.8 L164.5,282.7 L160.7,285.7 L157.0,288.8 L153.4,292.0 L150.0,295.4 L146.8,298.9 L143.6,302.5 L140.7,306.2 L137.9,310.1 L135.2,314.0 L132.8,318.0 L130.4,322.0 L128.3,326.2 L126.3,330.4 L124.5,334.7 L122.9,339.0 L121.5,343.3 L120.2,347.7 L119.1,352.2 L118.2,356.6 L117.5,361.1 L117.0,365.5 L116.6,370.0 L116.4,374.5 L116.4,378.9 L116.5,383.3 L116.9,387.7 L117.4,392.1 L118.0,396.4 L118.9,400.7 L119.9,404.9 L121.0,409.1 L122.4,413.2 L123.8,417.2 L125.4,421.1 L127.2,425.0 L129.1,428.8 L131.2,432.5 L133.4,436.0 L135.7,439.5 L138.1,442.9 L140.7,446.2 L143.4,449.3 L146.1,452.3 L149.0,455.2 L152.0,458.0 L155.1,460.6 L158.3,463.1 L161.5,465.5 L164.8,467.7 L168.2,469.8 L171.7,471.7 L175.2,473.5 L178.8,475.1 L182.4,476.6 L186.0,478.0 L189.7,479.1 L193.4,480.2 L197.1,481.1 L200.9,481.8 L204.6,482.4 L208.4,482.8 L212.2,483.1 L215.9,483.2 L219.6,483.2 L223.3,483.1 L227.0,482.8 L230.7,482.3 L234.3,481.7 L237.8,481.0 L241.3,480.1 L244.8,479.1 L248.2,478.0 L251.5,476.7 L254.8,475.4 L258.0,473.9 L261.1,472.2 L264.2,470.5 L267.1,468.7 L270.0,466.7 L272.7,464.7 L275.4,462.5 L278.0,460.3 L280.4,458.0 L282.8,455.6 L285.0,453.1 L287.2,450.5 L289.2,447.9 L291.1,445.2 L292.9,442.4 L294.5,439.6 L296.1,436.8 L297.5,433.9 L298.8,431.0 L300.0,428.0 L301.0,425.0 L301.9,422.0 L302.7,419.0 L303.4,415.9 L304.0,412.9 L304.4,409.8 L304.7,406.8 L304.9,403.7 L304.9,400.7 L304.9,397.7 L304.7,394.7 L304.4,391.7 L304.0,388.8 L303.4,385.9 L302.8,383.1 L302.1,380.3 L301.2,377.5 L300.2,374.8 L299.2,372.2 L298.0,369.6 L296.8,367.1 L295.4,364.6 L294.0,362.2 L292.5,359.9 L290.9,357.7 L289.2,355.5 L287.5,353.5 L285.7,351.5 L283.8,349.6 L281.8,347.8 L279.8,346.1 L277.8,344.4 L275.7,342.9 L273.5,341.5 L271.3,340.1 L269.1,338.9 L266.9,337.8 L264.6,336.7 L262.3,335.8 L259.9,334.9 L257.6,334.2 L255.3,333.6 L252.9,333.0 L250.5,332.6 L248.2,332.2 L245.8,332.0 L243.5,331.8 L241.1,331.8 L238.8,331.8 L236.5,331.9 L234.3,332.2 L232.0,332.5 L229.8,332.9 L227.6,333.4 L225.5,333.9 L223.4,334.6 L221.4,335.3 L219.4,336.1 L217.4,337.0 L215.5,337.9 L213.7,339.0 L211.9,340.0 L210.2,341.2 L208.5,342.4 L206.9,343.7 L205.4,345.0 L203.9,346.3 L202.6,347.7 L201.2,349.2 L200.0,350.7 L198.8,352.2 L197.7,353.8 L196.7,355.4 L195.7,357.0 L194.9,358.6 L194.1,360.3 L193.3,361.9 L192.7,363.6 L192.1,365.3 L191.6,367.0 L191.2,368.7 L190.9,370.4 L190.6,372.1 L190.4,373.8 L190.3,375.5 L190.2,377.1 L190.3,378.8 L190.3,380.4 L190.5,382.0 L190.7,383.6 L191.0,385.1 L191.3,386.7 L191.7,388.2 L192.2,389.6 L192.7,391.0 L193.3,392.4 L193.9,393.7 L194.6,395.0 L195.3,396.3 L196.1,397.5 L196.9,398.6 L197.7,399.7 L198.6,400.8 L199.5,401.8 L200.4,402.7 L201.4,403.6 L202.4,404.5 L203.4,405.3 L204.4,406.0 L205.5,406.7 L206.6,407.3 L207.6,407.9 L208.7,408.4 L209.8,408.8 L210.9,409.2 L212.0,409.6 L213.1,409.8 L214.2,410.1 L215.3,410.3 L216.4,410.4 L217.4,410.5 L218.5,410.5 L219.5,410.5 L220.6,410.4 L221.6,410.3 L222.5,410.1 L223.5,409.9 L224.4,409.7 L225.3,409.4 L226.2,409.1 L227.0,408.7 L227.8,408.3 L228.6,407.9 L229.3,407.5 L230.0,407.0 L230.7,406.5 L231.3,405.9 L231.9,405.4 L232.4,404.8 L232.9,404.2 L233.4,403.6 L233.8,403.0 L234.2,402.4 L234.5,401.8 L234.8,401.1 L235.1,400.5 L235.3,399.8 L235.5,399.2 L235.6,398.6 L235.7,397.9 L235.8,397.3 L235.8,396.7 L235.8,396.1 L235.7,395.5 L235.6,394.9 L235.5,394.4 L235.3,393.8 L235.1,393.3 L234.9,392.8 L234.7,392.3 L234.4,391.9 L234.1,391.5 L233.8,391.1 L233.4,390.7 L233.0,390.4 L232.6,390.1 L232.2,389.9 L231.8,389.6 L231.4,389.4 L230.9,389.3 L230.5,389.2\" fill=\"none\" stroke=\"#3A3530\" stroke-width=\"44\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path><path class=\"nm-draw {{navGo}}\" d=\"M42,41 L42.0,389.0 L42.6,396.3 L43.5,403.5 L44.7,410.7 L46.1,417.8 L47.8,424.8 L49.8,431.7 L52.1,438.6 L54.6,445.3 L57.3,451.9 L60.3,458.3 L63.6,464.7 L67.1,470.9 L70.8,476.9 L74.7,482.8 L78.9,488.4 L83.3,494.0 L87.8,499.3 L92.6,504.4 L97.5,509.3 L102.6,514.0 L107.9,518.5 L113.4,522.8 L118.9,526.9 L124.7,530.7 L130.5,534.3 L136.5,537.6 L142.6,540.7 L148.8,543.5 L155.1,546.1 L161.4,548.5 L167.9,550.6 L174.3,552.4 L180.9,554.0 L187.4,555.3 L194.1,556.3 L200.7,557.1 L207.3,557.6 L213.9,557.9 L220.5,557.9 L227.1,557.6 L233.7,557.1 L240.2,556.4 L246.7,555.3 L253.1,554.1 L259.4,552.6 L265.6,550.8 L271.8,548.8 L277.8,546.6 L283.8,544.2 L289.6,541.5 L295.3,538.6 L300.9,535.5 L306.3,532.2 L311.6,528.7 L316.7,525.0 L321.7,521.1 L326.5,517.0 L331.1,512.8 L335.5,508.3 L339.8,503.8 L343.8,499.1 L347.7,494.2 L351.3,489.2 L354.8,484.1 L358.0,478.9 L361.0,473.6 L363.8,468.1 L366.4,462.6 L368.7,457.0 L370.8,451.3 L372.7,445.6 L374.4,439.8 L375.8,434.0 L377.0,428.1 L378.0,422.2 L378.7,416.3 L379.2,410.4 L379.4,404.5 L379.5,398.6 L379.3,392.8 L378.8,386.9 L378.2,381.1 L377.3,375.4 L376.2,369.7 L374.9,364.1 L373.3,358.5 L371.6,353.0 L369.6,347.6 L367.5,342.4 L365.1,337.2 L362.6,332.1 L359.8,327.2 L356.9,322.3 L353.8,317.6 L350.5,313.1 L347.1,308.7 L343.5,304.4 L339.8,300.3 L335.9,296.4 L331.9,292.6 L327.7,289.1 L323.4,285.6 L319.0,282.4 L314.5,279.4 L309.9,276.5 L305.2,273.8 L300.4,271.4 L295.6,269.1 L290.6,267.0 L285.6,265.1 L280.6,263.5 L275.5,262.0 L270.4,260.7 L265.2,259.7 L260.1,258.8 L254.9,258.2 L249.7,257.7 L244.5,257.5 L239.4,257.5 L234.2,257.6 L229.1,258.0 L224.0,258.6 L219.0,259.4 L214.0,260.3 L209.1,261.5 L204.2,262.8 L199.4,264.3 L194.7,266.0 L190.1,267.9 L185.5,270.0 L181.1,272.2 L176.8,274.6 L172.6,277.1 L168.5,279.8 L164.5,282.7 L160.7,285.7 L157.0,288.8 L153.4,292.0 L150.0,295.4 L146.8,298.9 L143.6,302.5 L140.7,306.2 L137.9,310.1 L135.2,314.0 L132.8,318.0 L130.4,322.0 L128.3,326.2 L126.3,330.4 L124.5,334.7 L122.9,339.0 L121.5,343.3 L120.2,347.7 L119.1,352.2 L118.2,356.6 L117.5,361.1 L117.0,365.5 L116.6,370.0 L116.4,374.5 L116.4,378.9 L116.5,383.3 L116.9,387.7 L117.4,392.1 L118.0,396.4 L118.9,400.7 L119.9,404.9 L121.0,409.1 L122.4,413.2 L123.8,417.2 L125.4,421.1 L127.2,425.0 L129.1,428.8 L131.2,432.5 L133.4,436.0 L135.7,439.5 L138.1,442.9 L140.7,446.2 L143.4,449.3 L146.1,452.3 L149.0,455.2 L152.0,458.0 L155.1,460.6 L158.3,463.1 L161.5,465.5 L164.8,467.7 L168.2,469.8 L171.7,471.7 L175.2,473.5 L178.8,475.1 L182.4,476.6 L186.0,478.0 L189.7,479.1 L193.4,480.2 L197.1,481.1 L200.9,481.8 L204.6,482.4 L208.4,482.8 L212.2,483.1 L215.9,483.2 L219.6,483.2 L223.3,483.1 L227.0,482.8 L230.7,482.3 L234.3,481.7 L237.8,481.0 L241.3,480.1 L244.8,479.1 L248.2,478.0 L251.5,476.7 L254.8,475.4 L258.0,473.9 L261.1,472.2 L264.2,470.5 L267.1,468.7 L270.0,466.7 L272.7,464.7 L275.4,462.5 L278.0,460.3 L280.4,458.0 L282.8,455.6 L285.0,453.1 L287.2,450.5 L289.2,447.9 L291.1,445.2 L292.9,442.4 L294.5,439.6 L296.1,436.8 L297.5,433.9 L298.8,431.0 L300.0,428.0 L301.0,425.0 L301.9,422.0 L302.7,419.0 L303.4,415.9 L304.0,412.9 L304.4,409.8 L304.7,406.8 L304.9,403.7 L304.9,400.7 L304.9,397.7 L304.7,394.7 L304.4,391.7 L304.0,388.8 L303.4,385.9 L302.8,383.1 L302.1,380.3 L301.2,377.5 L300.2,374.8 L299.2,372.2 L298.0,369.6 L296.8,367.1 L295.4,364.6 L294.0,362.2 L292.5,359.9 L290.9,357.7 L289.2,355.5 L287.5,353.5 L285.7,351.5 L283.8,349.6 L281.8,347.8 L279.8,346.1 L277.8,344.4 L275.7,342.9 L273.5,341.5 L271.3,340.1 L269.1,338.9 L266.9,337.8 L264.6,336.7 L262.3,335.8 L259.9,334.9 L257.6,334.2 L255.3,333.6 L252.9,333.0 L250.5,332.6 L248.2,332.2 L245.8,332.0 L243.5,331.8 L241.1,331.8 L238.8,331.8 L236.5,331.9 L234.3,332.2 L232.0,332.5 L229.8,332.9 L227.6,333.4 L225.5,333.9 L223.4,334.6 L221.4,335.3 L219.4,336.1 L217.4,337.0 L215.5,337.9 L213.7,339.0 L211.9,340.0 L210.2,341.2 L208.5,342.4 L206.9,343.7 L205.4,345.0 L203.9,346.3 L202.6,347.7 L201.2,349.2 L200.0,350.7 L198.8,352.2 L197.7,353.8 L196.7,355.4 L195.7,357.0 L194.9,358.6 L194.1,360.3 L193.3,361.9 L192.7,363.6 L192.1,365.3 L191.6,367.0 L191.2,368.7 L190.9,370.4 L190.6,372.1 L190.4,373.8 L190.3,375.5 L190.2,377.1 L190.3,378.8 L190.3,380.4 L190.5,382.0 L190.7,383.6 L191.0,385.1 L191.3,386.7 L191.7,388.2 L192.2,389.6 L192.7,391.0 L193.3,392.4 L193.9,393.7 L194.6,395.0 L195.3,396.3 L196.1,397.5 L196.9,398.6 L197.7,399.7 L198.6,400.8 L199.5,401.8 L200.4,402.7 L201.4,403.6 L202.4,404.5 L203.4,405.3 L204.4,406.0 L205.5,406.7 L206.6,407.3 L207.6,407.9 L208.7,408.4 L209.8,408.8 L210.9,409.2 L212.0,409.6 L213.1,409.8 L214.2,410.1 L215.3,410.3 L216.4,410.4 L217.4,410.5 L218.5,410.5 L219.5,410.5 L220.6,410.4 L221.6,410.3 L222.5,410.1 L223.5,409.9 L224.4,409.7 L225.3,409.4 L226.2,409.1 L227.0,408.7 L227.8,408.3 L228.6,407.9 L229.3,407.5 L230.0,407.0 L230.7,406.5 L231.3,405.9 L231.9,405.4 L232.4,404.8 L232.9,404.2 L233.4,403.6 L233.8,403.0 L234.2,402.4 L234.5,401.8 L234.8,401.1 L235.1,400.5 L235.3,399.8 L235.5,399.2 L235.6,398.6 L235.7,397.9 L235.8,397.3 L235.8,396.7 L235.8,396.1 L235.7,395.5 L235.6,394.9 L235.5,394.4 L235.3,393.8 L235.1,393.3 L234.9,392.8 L234.7,392.3 L234.4,391.9 L234.1,391.5 L233.8,391.1 L233.4,390.7 L233.0,390.4 L232.6,390.1 L232.2,389.9 L231.8,389.6 L231.4,389.4 L230.9,389.3 L230.5,389.2\" pathLength=\"1\" fill=\"none\" stroke=\"#D4AF37\" stroke-width=\"44\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>\n<span class=\"navname\" style=\"font-weight: 200; font-size: 22px; letter-spacing: 4px\">baaskaraa</span>\n</a>\n<button type=\"button\" class=\"menubtn\" onClick=\"{{toggleMenu}}\" aria-label=\"Menu\">{{menuLabel}}</button>\n<div class=\"navlinks {{menuCls}}\" style=\"display: flex; flex-wrap: wrap; gap: 4px 22px; flex: 1 1 420px; justify-content: center\">\n<sc-for list=\"{{navItems}}\" as=\"n\" hint-placeholder-count=\"8\">\n<a class=\"navlink\" href=\"{{n.href}}\" onClick=\"{{closeMenu}}\" style=\"{{n.style}}\">{{n.label}}</a>\n</sc-for>\n<a class=\"livepill\" href=\"#live\" onClick=\"{{closeMenu}}\" aria-label=\"Live studio\" style=\"align-self: center; display: inline-flex; align-items: center; gap: 6px; font-size: 11px; letter-spacing: 2px; color: #F5F5F0; text-decoration: none; border: 1px solid #4A4A4A; border-radius: 999px; padding: 6px 12px\"><span style=\"width: 7px; height: 7px; border-radius: 50%; background: {{liveDot}}; display: inline-block\"></span>LIVE</a>\n</div>\n<div class=\"navsoc\" style=\"display: flex; align-items: center; gap: 0\"><a href=\"https://www.instagram.com/baaskaraa.studio/\" target=\"_blank\" rel=\"noopener\" aria-label=\"Instagram\" title=\"Instagram\" style=\"width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; color: #CFCFC8; text-decoration: none\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"></circle></svg></a><a href=\"https://www.youtube.com/@baaskaraa?sub_confirmation=1\" target=\"_blank\" rel=\"noopener\" aria-label=\"YouTube\" title=\"YouTube\" style=\"width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; color: #CFCFC8; text-decoration: none\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"5.5\" width=\"19\" height=\"13\" rx=\"4\"></rect><path d=\"M10 9.2v5.6l4.8-2.8z\" fill=\"currentColor\" stroke=\"none\"></path></svg></a><a href=\"https://www.tiktok.com/@baaskaraa.studio\" target=\"_blank\" rel=\"noopener\" aria-label=\"TikTok\" title=\"TikTok\" style=\"width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; color: #CFCFC8; text-decoration: none\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5\"></path><path d=\"M14 3.5c.6 2.6 2.4 4.2 5 4.5\"></path></svg></a><a href=\"https://www.facebook.com/baaskaraa.studio\" target=\"_blank\" rel=\"noopener\" aria-label=\"Facebook\" title=\"Facebook\" style=\"width: 38px; height: 38px; display: inline-flex; align-items: center; justify-content: center; color: #CFCFC8; text-decoration: none\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.5 8H16V5h-2a4 4 0 0 0-4 4v2H8v3h2v7h3v-7h2.2l.6-3H13V9.2c0-.7.4-1.2 1.5-1.2z\"></path></svg></a></div>\n</nav>\n<sc-if value=\"{{hasSub}}\" hint-placeholder-val=\"{{ false }}\">\n<nav aria-label=\"{{subLabel}}\" class=\"subnav\">\n<sc-for list=\"{{subItems}}\" as=\"s\" hint-placeholder-count=\"5\">\n<a class=\"sublink\" href=\"{{s.href}}\" aria-current=\"{{s.cur}}\">{{s.label}}</a>\n</sc-for>\n</nav>\n</sc-if>\n</header>\n\n<!-- 1 HERO -->\n<section id=\"top\" style=\"position: relative; background: #000; height: calc(100vh - 57px); min-height: 540px; max-height: 1100px; overflow: hidden\">\n<img src=\"{{heroPosterSrc}}\" alt=\"RESONANCE · Irumbulikkurichi, December 2026 — a flower observed, recorded and drawn\" fetchpriority=\"high\" decoding=\"async\" style=\"position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; display: block\">\n<video id=\"hero-motion\" src=\"{{heroVideoSrc}}\" poster=\"{{heroPosterSrc}}\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" preload=\"metadata\" aria-hidden=\"true\" onPlaying=\"{{heroOnPlaying}}\" style=\"position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; opacity: {{heroVideoOp}}; transition: opacity .6s ease; pointer-events: none\"></video>\n<div style=\"position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 26%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.55) 62%, rgba(0,0,0,0.88) 100%)\"></div>\n\n<div style=\"position: absolute; left: 0; right: 0; bottom: 0; padding: 0 24px clamp(24px, 4.5vh, 48px); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 12px\">\n<div class=\"hero-mw\" role=\"img\" aria-label=\"The baaskaraa mark: one line, inward and outward.\">\n<svg viewBox=\"0 0 422 600\" class=\"hero-mark\" aria-hidden=\"true\">\n<defs><linearGradient id=\"hgold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F0D27A\"></stop><stop offset=\"0.5\" stop-color=\"#D4AF37\"></stop><stop offset=\"1\" stop-color=\"#A8862A\"></stop></linearGradient></defs>\n<path d=\"M230.5,389.2 L230.9,389.3 L231.4,389.4 L231.8,389.6 L232.2,389.9 L232.6,390.1 L233.0,390.4 L233.4,390.7 L233.8,391.1 L234.1,391.5 L234.4,391.9 L234.7,392.3 L234.9,392.8 L235.1,393.3 L235.3,393.8 L235.5,394.4 L235.6,394.9 L235.7,395.5 L235.8,396.1 L235.8,396.7 L235.8,397.3 L235.7,397.9 L235.6,398.6 L235.5,399.2 L235.3,399.8 L235.1,400.5 L234.8,401.1 L234.5,401.8 L234.2,402.4 L233.8,403.0 L233.4,403.6 L232.9,404.2 L232.4,404.8 L231.9,405.4 L231.3,405.9 L230.7,406.5 L230.0,407.0 L229.3,407.5 L228.6,407.9 L227.8,408.3 L227.0,408.7 L226.2,409.1 L225.3,409.4 L224.4,409.7 L223.5,409.9 L222.5,410.1 L221.6,410.3 L220.6,410.4 L219.5,410.5 L218.5,410.5 L217.4,410.5 L216.4,410.4 L215.3,410.3 L214.2,410.1 L213.1,409.8 L212.0,409.6 L210.9,409.2 L209.8,408.8 L208.7,408.4 L207.6,407.9 L206.6,407.3 L205.5,406.7 L204.4,406.0 L203.4,405.3 L202.4,404.5 L201.4,403.6 L200.4,402.7 L199.5,401.8 L198.6,400.8 L197.7,399.7 L196.9,398.6 L196.1,397.5 L195.3,396.3 L194.6,395.0 L193.9,393.7 L193.3,392.4 L192.7,391.0 L192.2,389.6 L191.7,388.2 L191.3,386.7 L191.0,385.1 L190.7,383.6 L190.5,382.0 L190.3,380.4 L190.3,378.8 L190.2,377.1 L190.3,375.5 L190.4,373.8 L190.6,372.1 L190.9,370.4 L191.2,368.7 L191.6,367.0 L192.1,365.3 L192.7,363.6 L193.3,361.9 L194.1,360.3 L194.9,358.6 L195.7,357.0 L196.7,355.4 L197.7,353.8 L198.8,352.2 L200.0,350.7 L201.2,349.2 L202.6,347.7 L203.9,346.3 L205.4,345.0 L206.9,343.7 L208.5,342.4 L210.2,341.2 L211.9,340.0 L213.7,339.0 L215.5,337.9 L217.4,337.0 L219.4,336.1 L221.4,335.3 L223.4,334.6 L225.5,333.9 L227.6,333.4 L229.8,332.9 L232.0,332.5 L234.3,332.2 L236.5,331.9 L238.8,331.8 L241.1,331.8 L243.5,331.8 L245.8,332.0 L248.2,332.2 L250.5,332.6 L252.9,333.0 L255.3,333.6 L257.6,334.2 L259.9,334.9 L262.3,335.8 L264.6,336.7 L266.9,337.8 L269.1,338.9 L271.3,340.1 L273.5,341.5 L275.7,342.9 L277.8,344.4 L279.8,346.1 L281.8,347.8 L283.8,349.6 L285.7,351.5 L287.5,353.5 L289.2,355.5 L290.9,357.7 L292.5,359.9 L294.0,362.2 L295.4,364.6 L296.8,367.1 L298.0,369.6 L299.2,372.2 L300.2,374.8 L301.2,377.5 L302.1,380.3 L302.8,383.1 L303.4,385.9 L304.0,388.8 L304.4,391.7 L304.7,394.7 L304.9,397.7 L304.9,400.7 L304.9,403.7 L304.7,406.8 L304.4,409.8 L304.0,412.9 L303.4,415.9 L302.7,419.0 L301.9,422.0 L301.0,425.0 L300.0,428.0 L298.8,431.0 L297.5,433.9 L296.1,436.8 L294.5,439.6 L292.9,442.4 L291.1,445.2 L289.2,447.9 L287.2,450.5 L285.0,453.1 L282.8,455.6 L280.4,458.0 L278.0,460.3 L275.4,462.5 L272.7,464.7 L270.0,466.7 L267.1,468.7 L264.2,470.5 L261.1,472.2 L258.0,473.9 L254.8,475.4 L251.5,476.7 L248.2,478.0 L244.8,479.1 L241.3,480.1 L237.8,481.0 L234.3,481.7 L230.7,482.3 L227.0,482.8 L223.3,483.1 L219.6,483.2 L215.9,483.2 L212.2,483.1 L208.4,482.8 L204.6,482.4 L200.9,481.8 L197.1,481.1 L193.4,480.2 L189.7,479.1 L186.0,478.0 L182.4,476.6 L178.8,475.1 L175.2,473.5 L171.7,471.7 L168.2,469.8 L164.8,467.7 L161.5,465.5 L158.3,463.1 L155.1,460.6 L152.0,458.0 L149.0,455.2 L146.1,452.3 L143.4,449.3 L140.7,446.2 L138.1,442.9 L135.7,439.5 L133.4,436.0 L131.2,432.5 L129.1,428.8 L127.2,425.0 L125.4,421.1 L123.8,417.2 L122.4,413.2 L121.0,409.1 L119.9,404.9 L118.9,400.7 L118.0,396.4 L117.4,392.1 L116.9,387.7 L116.5,383.3 L116.4,378.9 L116.4,374.5 L116.6,370.0 L117.0,365.5 L117.5,361.1 L118.2,356.6 L119.1,352.2 L120.2,347.7 L121.5,343.3 L122.9,339.0 L124.5,334.7 L126.3,330.4 L128.3,326.2 L130.4,322.0 L132.8,318.0 L135.2,314.0 L137.9,310.1 L140.7,306.2 L143.6,302.5 L146.8,298.9 L150.0,295.4 L153.4,292.0 L157.0,288.8 L160.7,285.7 L164.5,282.7 L168.5,279.8 L172.6,277.1 L176.8,274.6 L181.1,272.2 L185.5,270.0 L190.1,267.9 L194.7,266.0 L199.4,264.3 L204.2,262.8 L209.1,261.5 L214.0,260.3 L219.0,259.4 L224.0,258.6 L229.1,258.0 L234.2,257.6 L239.4,257.5 L244.5,257.5 L249.7,257.7 L254.9,258.2 L260.1,258.8 L265.2,259.7 L270.4,260.7 L275.5,262.0 L280.6,263.5 L285.6,265.1 L290.6,267.0 L295.6,269.1 L300.4,271.4 L305.2,273.8 L309.9,276.5 L314.5,279.4 L319.0,282.4 L323.4,285.6 L327.7,289.1 L331.9,292.6 L335.9,296.4 L339.8,300.3 L343.5,304.4 L347.1,308.7 L350.5,313.1 L353.8,317.6 L356.9,322.3 L359.8,327.2 L362.6,332.1 L365.1,337.2 L367.5,342.4 L369.6,347.6 L371.6,353.0 L373.3,358.5 L374.9,364.1 L376.2,369.7 L377.3,375.4 L378.2,381.1 L378.8,386.9 L379.3,392.8 L379.5,398.6 L379.4,404.5 L379.2,410.4 L378.7,416.3 L378.0,422.2 L377.0,428.1 L375.8,434.0 L374.4,439.8 L372.7,445.6 L370.8,451.3 L368.7,457.0 L366.4,462.6 L363.8,468.1 L361.0,473.6 L358.0,478.9 L354.8,484.1 L351.3,489.2 L347.7,494.2 L343.8,499.1 L339.8,503.8 L335.5,508.3 L331.1,512.8 L326.5,517.0 L321.7,521.1 L316.7,525.0 L311.6,528.7 L306.3,532.2 L300.9,535.5 L295.3,538.6 L289.6,541.5 L283.8,544.2 L277.8,546.6 L271.8,548.8 L265.6,550.8 L259.4,552.6 L253.1,554.1 L246.7,555.3 L240.2,556.4 L233.7,557.1 L227.1,557.6 L220.5,557.9 L213.9,557.9 L207.3,557.6 L200.7,557.1 L194.1,556.3 L187.4,555.3 L180.9,554.0 L174.3,552.4 L167.9,550.6 L161.4,548.5 L155.1,546.1 L148.8,543.5 L142.6,540.7 L136.5,537.6 L130.5,534.3 L124.7,530.7 L118.9,526.9 L113.4,522.8 L107.9,518.5 L102.6,514.0 L97.5,509.3 L92.6,504.4 L87.8,499.3 L83.3,494.0 L78.9,488.4 L74.7,482.8 L70.8,476.9 L67.1,470.9 L63.6,464.7 L60.3,458.3 L57.3,451.9 L54.6,445.3 L52.1,438.6 L49.8,431.7 L47.8,424.8 L46.1,417.8 L44.7,410.7 L43.5,403.5 L42.6,396.3 L42.0,389.0 L42,41\" pathLength=\"1\" fill=\"none\" stroke=\"url(#hgold)\" stroke-width=\"34\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke-dasharray: 1; stroke-dashoffset: {{introOff}}; transition: {{introTrans}}\"></path>\n</svg>\n<span class=\"hm-l hm-agam\" style=\"opacity: {{hAgamOp}}\">AGAM</span>\n<span class=\"hm-l hm-puram\" style=\"opacity: {{hPuramOp}}\">PURAM</span>\n</div>\n<div style=\"display: flex; flex-direction: column; align-items: center; gap: 12px; opacity: {{heroOp}}; transform: {{heroShift}}; transition: opacity 1.4s ease, transform 1.4s ease\">\n<div style=\"font-weight: 200; font-size: clamp(52px, 8vw, 112px); line-height: 0.9; letter-spacing: 0.03em; color: #F5F5F0\">baaskaraa</div>\n<h1 style=\"margin: 0; font-weight: 300; font-size: clamp(20px, 2.5vw, 32px); letter-spacing: 1px; color: #F5F5F0; line-height: 1.3\">Understanding is all. <span style=\"color: #D4AF37\">Expression is art.</span></h1>\n<div style=\"font-size: 12px; letter-spacing: clamp(1.5px, 0.35vw, 4px); line-height: 1.8; text-transform: uppercase; color: #CFCFC8\">Painter · Sculptor · Poet · Digital artist<span style=\"color: #6E6E68\"> — </span>Singapore · India</div>\n<div style=\"margin-top: 6px; font-size: 12px; line-height: 1.6; color: #F5F5F0\"><span style=\"color: #D4AF37; letter-spacing: 2px\">RESONANCE</span> <span>· Irumbulikkurichi, December 2026</span></div>\n<a href=\"#journal\" style=\"display: inline-block; color: #F5F5F0; font-size: 13px; font-weight: 500; text-underline-offset: 5px; padding: 8px 12px\">Follow the exploration →</a>\n<button type=\"button\" aria-label=\"{{heroPlayLabel}} background film\" onClick=\"{{heroToggle}}\" style=\"min-height: 44px; background: transparent; border: 1px solid #CFCFC8; border-radius: 22px; color: inherit; font: inherit; font-size: 11px; padding: 0 16px; cursor: pointer\">{{heroPlayLabel}}</button>\n</div>\n</div>\n</section>\n\n<!-- 5a NOW: IN PRODUCTION -->\n<section id=\"journal\" style=\"background: #0E0E10; color: #F5F5F0; padding: 120px 24px; overflow-x: hidden\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px; min-width: 0\">\n<div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px 24px; min-width: 0\">\n<div style=\"display: flex; flex-direction: column; gap: 10px; min-width: 0\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Now</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4vw, 48px)\">In the making.</h2>\n</div>\n<div style=\"display: flex; align-items: center; gap: 10px; font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #A8A8A0; min-width: 0; max-width: 100%\"><span style=\"width: 8px; height: 8px; border-radius: 50%; background: #D4AF37; display: inline-block; flex: none\"></span><span style=\"min-width: 0; overflow-wrap: break-word\">The current project · one idea, itemised as it grows</span></div>\n</div>\n<div style=\"max-width: 820px; width: 100%; display: flex; flex-direction: column; gap: 16px; min-width: 0\">\n<div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">Found at Santhi's house, Irumbulikkurichi · December 2026</div>\n<div style=\"display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 18px\"><div style=\"font-size: clamp(32px, 3.8vw, 46px); font-weight: 600; line-height: 1.1\">Flower, Plant to Form</div></div>\n<p style=\"margin: 0; font-size: 17px; line-height: 1.8; color: #CFCFC8\">A flowering plant at his mother-in-law's home in Irumbulikkurichi held his attention. RESONANCE follows that one encounter as it becomes art: photographed, filmed, sketched and painted, each piece kept as its own work — the way a single drawing stands on its own, not only as a draft of something larger.</p>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.7; color: #8A8A84\">இரும்புலிக்குறிச்சியில் என் மாமியாரின் வீட்டிலிருந்த ஒரு பூச்செடி என் கவனத்தை ஈர்த்தது. அந்தச் சந்திப்பு எவ்வாறு கலையாக உருவாகிறது என்பதைத் தொடர்ந்து பாருங்கள்.</p>\n<sc-if value=\"{{showNowMore}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-direction: column; gap: 16px; font-size: 16px; line-height: 1.8; color: #CFCFC8\">\n<p style=\"margin: 0\">This is how every project will be built from here: not one finished piece revealed at the end, but each stage — photograph, film, sketch, painting — catalogued the moment it exists, so the whole project can one day be shown as a complete body of work, start to finish, the way it was actually made.</p>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 6px 24px; font-size: 14px\">\n<div><span style=\"color: #D4AF37\">01</span> Photograph: in hand</div>\n<div><span style=\"color: #D4AF37\">02</span> Chapter 01 film: released</div>\n<div><span style=\"color: #D4AF37\">03</span> First expression, the study: complete</div>\n<div><span style=\"color: #D4AF37\">04</span> 6 × 4 ft oil painting: planned</div>\n<div><span style=\"color: #D4AF37\">05</span> 2027 continuation, Singapore: planned</div>\n</div>\n</div>\n</sc-if>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{toggleNowMore}}\" style=\"align-self: flex-start; min-height: 44px; padding: 0 20px; font-size: 12px; border-color: #4A4A50; color: #CFCFC8\">{{nowMoreLabel}}</button>\n</div>\n<div class=\"rs-feature\">\n<article class=\"rs-film\">\n<div class=\"rs-video-wrap\">\n<sc-if value=\"{{chapterPlaying}}\" hint-placeholder-val=\"{{ false }}\">\n<iframe src=\"https://www.youtube-nocookie.com/embed/gY-xv9iJkVY?autoplay=1&rel=0\" title=\"RESONANCE — Chapter 01: The Encounter\" style=\"position: absolute; inset: 0; width: 100%; height: 100%; border: 0\" allow=\"autoplay; encrypted-media; picture-in-picture\" allowfullscreen></iframe>\n</sc-if>\n<sc-if value=\"{{chapterNotPlaying}}\" hint-placeholder-val=\"{{ true }}\">\n<button type=\"button\" class=\"rs-play-trigger\" aria-label=\"Play RESONANCE Chapter 01 — The Encounter\" onClick=\"{{playChapter}}\">\n<img src=\"/_blob/14a61376aa036b8d4400be40e08f0873\" alt=\"RESONANCE Chapter 01 — The Encounter, opening frame\" style=\"width: 100%; height: 100%; object-fit: cover; display: block\">\n<span class=\"rs-play-dim\" aria-hidden=\"true\">▶</span>\n</button>\n</sc-if>\n</div>\n<div class=\"rs-film-copy\">\n<div class=\"rs-label\">Chapter 01 · 48 seconds</div>\n<h3>The Encounter</h3>\n<p>The plant. Time spent with it. The first marks on paper. Irumbulikkurichi, December 2026.</p>\n<p style=\"font-size: 13px; color: #8A8A84\">செடி. அருகில் செலவிட்ட நேரம். தாளில் தோன்றிய முதல் கோடுகள்.</p>\n<div class=\"rs-actions\">\n<a class=\"rs-button rs-primary\" href=\"#journal-follow\">Follow the making</a>\n<button class=\"rs-button\" type=\"button\" onClick=\"{{shareNow}}\">Share</button>\n<a class=\"rs-textlink\" href=\"mailto:studio@baaskaraa.com?subject=RESONANCE%20-%20A%20thought\">Share a thought</a>\n</div>\n<p class=\"rs-feedback\" aria-live=\"polite\">{{shareMsg}}</p>\n</div>\n</article>\n<article class=\"rs-study\">\n<div class=\"rs-study-art\">\n<button id=\"rs-open-art\" class=\"rs-art-button\" type=\"button\" aria-label=\"View the corrected original study at full size\" onClick=\"{{openStudy}}\">\n<img src=\"/_blob/575b3c9b4faf18e5786f361f241fb045\" alt=\"RESONANCE study in a virtual dark frame and ivory mount\">\n<span class=\"rs-expand\" aria-hidden=\"true\">⤢</span>\n</button>\n</div>\n<div class=\"rs-study-copy\">\n<div class=\"rs-label\">Original study · Completed</div>\n<h3>The first expression</h3>\n<p>An encounter expressed through colour, line and cubical space.</p>\n<p class=\"rs-caption\">Virtual framing preview. Enquire about the original artwork.</p>\n<a class=\"rs-button rs-primary\" href=\"mailto:studio@baaskaraa.com?subject=RESONANCE%20Original%20Study%20-%20Acquisition%20Enquiry&amp;body=I%20would%20like%20to%20know%20the%20details%2C%20price%20and%20availability%20of%20the%20original%20study.\">Enquire to acquire</a>\n<button class=\"rs-textlink\" type=\"button\" onClick=\"{{openStudy}}\">View full study</button>\n</div>\n</article>\n</div>\n<section class=\"rs-possibilities\" aria-labelledby=\"rs-possibilities-title\">\n<div class=\"rs-section-head\">\n<h3 id=\"rs-possibilities-title\">One encounter. Many possibilities.</h3>\n<p>As the work grows, its expressions may change.</p>\n</div>\n<div class=\"rs-collection\">\n<article class=\"rs-wearable\">\n<div class=\"rs-concept-picture\"><img loading=\"lazy\" src=\"/_blob/978645978806ba1ca046c0467db138ca\" alt=\"RESONANCE floral saree digital design concept\"><span>Digital concept</span></div>\n<div class=\"rs-collection-copy\">\n<h4>Wearable art</h4>\n<p>A saree, a scarf, a possibility to live with the art.</p>\n<a class=\"rs-textlink\" href=\"mailto:studio@baaskaraa.com?subject=RESONANCE%20Wearable%20Art%20-%20Register%20Interest&amp;body=Please%20let%20me%20know%20when%20the%20samples%20and%20ordering%20details%20are%20ready.\">Register interest →</a>\n</div>\n</article>\n<article class=\"rs-collection-card\">\n<div class=\"rs-detail-picture\"><img loading=\"lazy\" src=\"/_blob/6289d0784e489e15a48ff31cae87e21c\" alt=\"Original RESONANCE study, showing the floral composition and cubical structure\"><span>Original study · detail</span></div>\n<div class=\"rs-collection-copy\">\n<div class=\"rs-label\">Planned</div>\n<h4>6 × 4 ft oil painting</h4>\n<p>A work yet to emerge. Follow its development or register collector interest.</p>\n<a class=\"rs-textlink\" href=\"mailto:studio@baaskaraa.com?subject=RESONANCE%206x4%20Painting%20-%20Collector%20Interest\">Collector interest →</a>\n</div>\n</article>\n<article class=\"rs-future\">\n<div class=\"rs-label\">Possibilities</div>\n<h4>Object. Space. Light.</h4>\n<p>The cube may take form in sculpture, installation or an interactive digital experience.</p>\n<a class=\"rs-textlink\" href=\"#journal-follow\">Follow its development →</a>\n</article>\n</div>\n</section>\n<div id=\"journal-follow\" style=\"display: flex; flex-direction: column; gap: 10px; padding-top: 8px; border-top: 1px solid #2A2A2E; scroll-margin-top: 90px\">\n<div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">RESONANCE · RLS001 · 30 December 2026</div>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.7; color: #CFCFC8; max-width: 640px\">The first piece of this project, out now: a short film and a set of stills of the flower itself — not the painting, just the beginning of looking.</p>\n<div style=\"display: flex; flex-wrap: wrap; gap: 8px 20px; font-size: 13px; letter-spacing: 1px; text-transform: uppercase\">\n<a href=\"https://www.instagram.com/baaskaraa.studio/\" style=\"color: #D4AF37\">Instagram</a>\n<a href=\"https://www.facebook.com/baaskaraa.studio\" style=\"color: #D4AF37\">Facebook</a>\n<a href=\"https://www.threads.net/@baaskaraa.studio\" style=\"color: #D4AF37\">Threads</a>\n<a href=\"https://www.tiktok.com/@baaskaraa.studio\" style=\"color: #D4AF37\">TikTok</a>\n<a href=\"https://www.youtube.com/@baaskaraa\" style=\"color: #D4AF37\">YouTube</a>\n</div>\n</div>\n<div style=\"font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600; margin-top: 12px\">bWithMe · the next chapter</div>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.7; color: #CFCFC8; max-width: 580px\">Stay with the art as it grows. See the making and return for the next chapter.</p>\n<div style=\"display: flex; flex-wrap: wrap; gap: 12px; margin-top: 4px\">\n<a class=\"btn-gold\" href=\"https://whatsapp.com/channel/0029Vb9SGON47XeA1YSWOy3j\" target=\"_blank\" rel=\"noopener\">FOLLOW ON WHATSAPP</a>\n<a class=\"btn-line\" href=\"#live\">VISIT LIVE</a>\n<a class=\"btn-line\" href=\"#engage\">JOIN THE STUDIO CIRCLE</a>\n</div>\n</div>\n</section>\n<sc-if value=\"{{studyOpen}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-modal=\"true\" aria-label=\"RESONANCE · Original study\" style=\"position: fixed; inset: 0; z-index: 100; background: rgba(16,16,18,.94); display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box; gap: 16px\">\n<button type=\"button\" class=\"btn-line\" onClick=\"{{closeStudy}}\" style=\"position: absolute; top: 16px; right: 16px; min-height: 44px; padding: 0 18px\">CLOSE</button>\n<img src=\"/_blob/6289d0784e489e15a48ff31cae87e21c\" alt=\"Corrected photograph of the original RESONANCE study\" style=\"max-width: min(92vw, 900px); max-height: 72vh; object-fit: contain\">\n<p style=\"margin: 0; font-size: 13px; color: #A8A8A0; text-align: center; max-width: 640px\">Photograph of the original study, corrected for exposure and perspective.</p>\n</div>\n</sc-if>\n\n\n\n<!-- 2 THE ARTIST -->\n<section id=\"artist\" style=\"background: #F5F5F0; color: #1A1A1D; padding: 120px 24px\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 72px\">\n<div style=\"display: flex; flex-wrap: wrap; gap: 56px; align-items: flex-start\">\n<div style=\"flex: 0 1 380px; width: 100%; max-width: 380px; display: flex; flex-direction: column; gap: 28px\">\n<figure style=\"width: 100%; margin: 0; display: flex; flex-direction: column; gap: 8px\"><img src=\"/_blob/fbfa54ec33ddc83e52e6663fdd838f40\" alt=\"baaskaraa in profile, looking away: shaved head, silver beard, printed shirt\" style=\"width: 100%; aspect-ratio: 3 / 4; object-fit: cover; object-position: 30% 25%; display: block\"><figcaption style=\"font-size: 12px; letter-spacing: 1px; color: #6B6B6B\">Photograph: Deva Baskar</figcaption></figure>\n<figure style=\"margin: 0; width: 100%; display: flex; flex-direction: column; gap: 8px\"><img src=\"/_blob/b96ecfe52e521411043b2a6fe4f7ca94\" alt=\"Baskar and Suguna Baskar at the Golden Point Award 2013, Suguna holding her 1st Prize trophy for Tamil poetry\" style=\"width: 100%; display: block\"><figcaption style=\"font-size: 13px; line-height: 1.5; color: #5A5A5A\">Baskar and Suguna Baskar at the Golden Point Award, Singapore, 7 November 2013. Same night, same language: her 1st Prize, his 3rd, for Tamil poetry.</figcaption></figure>\n</div>\n<div style=\"flex: 1 1 460px; display: flex; flex-direction: column; gap: 20px\">\n<div class=\"lbl\" style=\"color: #8A6D12\">The Artist</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(28px, 3.4vw, 42px); line-height: 1.25\">A traditional painter. A digital artist. A poet.</h2>\n<sc-for list=\"{{summary}}\" as=\"p\" hint-placeholder-count=\"5\">\n<p style=\"margin: 0; font-size: 17px; line-height: 1.8; color: #3A3A3A\">{{p}}</p>\n</sc-for>\n<button type=\"button\" id=\"story-btn\" class=\"btn-line\" onClick=\"{{toggleStory}}\" style=\"align-self: flex-start; margin-top: 8px; color: #8A6D12; border-color: #8A6D12\">{{storyLabel}}</button>\n</div>\n</div>\n\n<!-- The full story, in chapters -->\n<sc-if value=\"{{showStory}}\" hint-placeholder-val=\"{{ false }}\">\n<div id=\"artist-story\" class=\"ch-wrap\">\n<nav class=\"ch-index\" aria-label=\"Chapters\">\n<sc-for list=\"{{chs}}\" as=\"c\" hint-placeholder-count=\"6\">\n<a href=\"#{{c.id}}\">{{c.no}} · {{c.title}}</a>\n</sc-for>\n</nav>\n<sc-for list=\"{{chs}}\" as=\"c\" hint-placeholder-count=\"6\">\n<article id=\"{{c.id}}\" class=\"ch\">\n<figure class=\"ch-fig\"><a href=\"{{c.rec}}\" title=\"Open in the archive\"><img src=\"{{c.src}}\" alt=\"{{c.alt}}\" loading=\"lazy\"></a><figcaption>{{c.cap}}</figcaption></figure>\n<div class=\"ch-txt\">\n<div class=\"lbl\" style=\"color: #8A6D12\">Chapter {{c.no}} · {{c.years}}</div>\n<h3>{{c.title}}</h3>\n<sc-for list=\"{{c.paras}}\" as=\"p\" hint-placeholder-count=\"4\">\n<p>{{p}}</p>\n</sc-for>\n<a class=\"ch-rec\" href=\"{{c.rl}}\">In the record · {{c.years}} →</a>\n</div>\n</article>\n</sc-for>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{closeStory}}\" style=\"align-self: flex-start; margin-top: 32px; color: #8A6D12; border-color: #8A6D12\">CLOSE THE STORY ↑</button>\n</div>\n</sc-if>\n\n<!-- Lineage -->\n<div id=\"artist-lineage\" style=\"background: #1A1A1D; color: #F5F5F0; padding: 56px clamp(24px, 5vw, 64px); display: flex; flex-direction: column; gap: 28px\">\n<div style=\"display: flex; flex-direction: column; gap: 12px; max-width: 820px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">The institution · since 1850</div>\n<h3 style=\"margin: 0; font-weight: 600; font-size: clamp(24px, 3vw, 34px)\">Since 1850. India's oldest art school.</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.8; color: #CFCFC8\">The Government College of Arts and Crafts, Chennai: the school of K.C.S. Paniker and the Madras Art Movement, and of the founders of Cholamandal Artists' Village. Baskar studied there among the masters of his time: Bachelor of Fine Arts, First Class with Distinction, 1994–1999, then the Master of Fine Arts, until the digital age called in 2000.</p>\n</div>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{toggleTeachers}}\" style=\"align-self: flex-start\">{{teachersLabel}}</button>\n<sc-if value=\"{{showTeachers}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 16px\">\n<sc-for list=\"{{teachers}}\" as=\"t\" hint-placeholder-count=\"5\">\n<div style=\"border-top: 1px solid #D4AF37; padding-top: 14px; display: flex; flex-direction: column; gap: 6px\">\n<div style=\"font-size: 17px; font-weight: 600\">{{t.name}}</div>\n<div style=\"font-size: 13px; line-height: 1.6; color: #A8A8A0\">{{t.role}}</div>\n</div>\n</sc-for>\n</div>\n</sc-if>\n</div>\n\n<!-- Recognition, every line linked to its record -->\n<div id=\"artist-recognition\" style=\"display: flex; flex-direction: column; gap: 32px\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\">\n<div class=\"lbl\" style=\"color: #8A6D12\">Recognition</div>\n<h3 style=\"margin: 0; font-weight: 600; font-size: clamp(26px, 3.2vw, 38px)\">Recognised in India, the USA and Singapore.</h3>\n</div>\n<div class=\"rc-list\">\n<sc-for list=\"{{recog}}\" as=\"g\" hint-placeholder-count=\"3\">\n<div class=\"rc-g\"><div class=\"rc-r\">{{g.region}}</div><ul>\n<sc-for list=\"{{g.items}}\" as=\"i\" hint-placeholder-count=\"3\">\n<li><a href=\"{{i.h}}\">{{i.t}}</a></li>\n</sc-for>\n</ul></div>\n</sc-for>\n</div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 56px; align-items: flex-start; margin-top: 8px\">\n<div style=\"flex: 1 1 420px; display: flex; flex-direction: column; gap: 16px\">\n<p style=\"margin: 0; font-size: 16px; line-height: 1.8; color: #3A3A3A; max-width: 560px\">The full record, year by year from 1988, with every award, exhibition, project and press notice linked to its document, is kept in the Archive.</p>\n<div style=\"display: flex; flex-wrap: wrap; gap: 12px\">\n<a class=\"btn-line\" href=\"#chronology\" style=\"color: #8A6D12; border-color: #8A6D12\">SEE THE FULL RECORD</a>\n<a class=\"btn-line\" href=\"#documents\" style=\"color: #8A6D12; border-color: #8A6D12\">DOCUMENTS & MEDIA</a>\n</div>\n</div>\n<a href=\"#PR-2014-01-024\" style=\"flex: 1 1 380px; display: flex; flex-direction: column; gap: 12px; text-decoration: none; color: inherit\">\n<img src=\"/_blob/3556958c05ecf413bae5e86e65b6f7f2\" alt=\"Tabla! newspaper, 16 May 2014: Bird Sanctum by Baskar for Project LAVA\" style=\"width: 100%; display: block\">\n<span style=\"font-size: 14px; font-style: italic; color: #5A5A5A\">Tabla!, Singapore, 16 May 2014 — <span style=\"font-style: normal\">Bird Sanctum</span>, after Ma. Elangkannan's novel <span style=\"font-style: normal\">Kuruvi Kottam</span>, Project LAVA, National Arts Council and National Library Board.</span>\n</a>\n</div>\n</div>\n</div>\n</section>\n\n<!-- 4 WORKS -->\n<section id=\"works\" style=\"background: #2D2D2D; padding: 120px 24px\">\n<div style=\"max-width: 1240px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px\">\n<div style=\"display: flex; flex-direction: column; gap: 10px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Artworks</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(30px, 3.6vw, 44px); color: #F5F5F0\">Seen. Entered. Read.</h2>\n<div style=\"font-size: 16px; color: #CFCFC8\">From idea and sketch to painting, sculpture, digital form and the written word.</div>\n</div>\n<div role=\"tablist\" aria-label=\"Chapters\" style=\"display: flex; flex-wrap: wrap; gap: 0; border-bottom: 1px solid #4A4A4A\">\n<sc-for list=\"{{chapters}}\" as=\"c\" hint-placeholder-count=\"3\">\n<button type=\"button\" role=\"tab\" aria-selected=\"{{c.on}}\" onClick=\"{{c.pick}}\" style=\"{{c.style}}\">{{c.label}}</button>\n</sc-for>\n</div>\n\n<sc-if value=\"{{isArt}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: flex; flex-direction: column; gap: 28px\">\n<div role=\"group\" aria-label=\"Filter works\" style=\"display: flex; flex-wrap: wrap; gap: 10px\">\n<sc-for list=\"{{filters}}\" as=\"f\" hint-placeholder-count=\"6\">\n<button type=\"button\" class=\"chip\" onClick=\"{{f.pick}}\" style=\"{{f.style}}\">{{f.label}}</button>\n</sc-for>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 32px 20px\">\n<sc-for list=\"{{shownWorks}}\" as=\"w\" hint-placeholder-count=\"9\">\n<button type=\"button\" class=\"work\" onClick=\"{{w.open}}\" aria-label=\"View {{w.title}}\" title=\"{{w.tip}}\">\n<img src=\"{{w.thumb}}\" alt=\"{{w.title}}, {{w.medium}}\" style=\"width: 100%; aspect-ratio: 4 / 5; object-fit: {{w.fit}}; object-position: {{w.pos}}; display: block; background: #1A1A1D\">\n<div style=\"display: flex; flex-direction: column; gap: 4px\">\n<div class=\"wno\">{{w.inv}}</div>\n<div style=\"font-size: 16px; font-weight: 600; color: #F5F5F0\">{{w.title}}</div>\n<div style=\"font-size: 13px; color: #A8A8A0\">{{w.year}} · {{w.medium}}</div>\n</div>\n</button>\n</sc-for>\n</div>\n<sc-if value=\"{{isEmpty}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"border: 1px dashed #4A4A4A; padding: 32px; text-align: center; color: #CFCFC8; font-size: 16px; line-height: 1.7\">Current available works are shared on request.<br><a href=\"mailto:studio@baaskaraa.com\" style=\"color: #D4AF37\">Request the list →</a></div>\n</sc-if>\n<sc-if value=\"{{hasMore}}\" hint-placeholder-val=\"{{ true }}\">\n<div style=\"display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 14px 24px; margin-top: 8px\">\n<div style=\"font-size: 14px; color: #A8A8A0\">Showing {{shownCount}} of {{totalCount}}</div>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{showMore}}\">SHOW MORE</button>\n<button type=\"button\" onClick=\"{{showAll}}\" style=\"background: none; border: none; color: #D4AF37; font-family: inherit; font-size: 14px; letter-spacing: 1px; cursor: pointer; min-height: 44px\">Show all →</button>\n</div>\n</sc-if>\n</div>\n</sc-if>\n\n<sc-if value=\"{{isDigital}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-direction: column; gap: 40px\">\n<div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 32px 20px\">\n<sc-for list=\"{{digitalWorks}}\" as=\"w\" hint-placeholder-count=\"3\">\n<button type=\"button\" class=\"work\" onClick=\"{{w.open}}\" aria-label=\"View {{w.title}}\" title=\"{{w.tip}}\">\n<img src=\"{{w.src}}\" alt=\"{{w.title}}, {{w.medium}}\" style=\"width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: {{w.pos}}; display: block; background: #1A1A1D\">\n<div style=\"display: flex; flex-direction: column; gap: 4px\">\n<div class=\"wno\">{{w.inv}}</div>\n<div style=\"font-size: 16px; font-weight: 600; color: #F5F5F0\">{{w.title}}</div>\n<div style=\"font-size: 13px; color: #A8A8A0\">{{w.year}} · {{w.medium}}</div>\n</div>\n</button>\n</sc-for>\n</div>\n<div style=\"border-top: 1px solid #4A4A4A; padding-top: 40px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center\">\n<div style=\"flex: 1 1 420px; display: flex; flex-direction: column; gap: 14px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Digital · motion · broadcast</div>\n<h3 style=\"margin: 0; font-weight: 600; font-size: clamp(24px, 2.8vw, 32px); color: #F5F5F0\">The same hand, on screen.</h3>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.8; color: #CFCFC8\">The studio is for art. Behind it are two decades of digital creation: motion graphics, title design and visual effects for broadcast at RiGHTMiND and Mediacorp, and now 3D sculpture and VR. The showreel and past works stay here so fellow digital artists and studios can see the level for themselves, and start a collaboration.</p>\n<div style=\"display: flex; flex-wrap: wrap; gap: 12px; margin-top: 6px\">\n<a class=\"btn-gold\" href=\"#showreel\">WATCH THE SHOWREEL</a>\n<a class=\"btn-line\" href=\"mailto:studio@baaskaraa.com?subject=%5BPress%5D%20Digital%20portfolio%20access\">FULL PORTFOLIO — ASK FOR ACCESS</a>\n</div>\n<div style=\"font-size: 12px; color: #8A8A84\">Broadcast works shown with the permission and copyright of their owners.</div>\n</div>\n<figure id=\"showreel\" style=\"flex: 1 1 460px; margin: 0; display: flex; flex-direction: column; gap: 8px; scroll-margin-top: 90px\"><video src=\"/_blob/2a61142416205ac763a5a5b6380a1090\" poster=\"/_blob/a75605ac6e384582f6f962af4f65e180\" autoplay=\"\" muted=\"\" loop=\"\" playsinline=\"\" controls=\"\" style=\"width: 100%; aspect-ratio: 16 / 9; display: block; background: #1A1A1D\"></video><figcaption style=\"font-size: 12px; color: #8A8A84\">CNA brand animation, concept to creation by Baskar · © Mediacorp</figcaption></figure>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 16px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Mediacorp · CNA · 2014–2023</div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px\">\n<figure style=\"margin: 0; display: flex; flex-direction: column; gap: 8px\"><img src=\"/_blob/75aa4a699493cd0ffdcb81a846d595bb\" alt=\"Baskar at his desk in the CNA newsroom\" style=\"width: 100%; aspect-ratio: 4 / 5; object-fit: cover; display: block\"><figcaption style=\"font-size: 13px; color: #CFCFC8\">At work in the CNA newsroom: motion graphics for an international news channel.</figcaption></figure>\n<figure style=\"margin: 0; display: flex; flex-direction: column; gap: 8px\"><img src=\"/_blob/e3d509517cbfbf36e430ecf65ead61ee\" alt=\"PromaxBDA 2015 Global Excellence Award trophy\" style=\"width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 70%; display: block\"><figcaption style=\"font-size: 13px; color: #CFCFC8\">PromaxBDA Global Excellence Awards 2015: Art Direction &amp; Design, Program-Specific Logo, for CNA's <i>Documentary of the Week</i>.</figcaption></figure>\n<figure style=\"margin: 0; display: flex; flex-direction: column; gap: 8px\"><img src=\"/_blob/906548d87f4725d0d9ed37ef28eb5be8\" alt=\"Baskar holding his Mediacorp Long Service Award\" style=\"width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: center 40%; display: block\"><figcaption style=\"font-size: 13px; color: #CFCFC8\">Mediacorp Long Service Award, 16 September 2021.</figcaption></figure>\n</div>\n</div>\n</div>\n</sc-if>\n\n<sc-if value=\"{{isLit}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-direction: column; gap: 48px; color: #F5F5F0\">\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px\">\n<div style=\"background: #1A1A1D; padding: 36px; display: flex; flex-direction: column; gap: 14px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">On life</div>\n<p style=\"margin: 0; font-weight: 300; font-size: 20px; line-height: 1.7\">Understanding is all. Expression is life. Expression alone doesn't become life. If you do not understand completely, you will try to fill the missing part through various actions — living like this and living like that — which may look like life.</p>\n<div style=\"font-size: 13px; letter-spacing: 2px; color: #D4AF37\">— baaskaraa</div>\n</div>\n<div style=\"background: #1A1A1D; padding: 36px; display: flex; flex-direction: column; gap: 14px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">On art</div>\n<p style=\"margin: 0; font-weight: 300; font-size: 20px; line-height: 1.7\">Understanding is all. Expression is art. Expression alone doesn't become art. If you do not understand completely, you will try to fill the missing part through various actions — doing like this and doing like that — which may look like art.</p>\n<div style=\"font-size: 13px; letter-spacing: 2px; color: #D4AF37\">— baaskaraa</div>\n</div>\n<div style=\"background: #1A1A1D; padding: 36px; display: flex; flex-direction: column; gap: 14px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Statement II</div>\n<p style=\"margin: 0; font-weight: 300; font-size: 20px; line-height: 1.7; white-space: pre-line\">I think in the digital.\nI reach to make it physical.\nBetween the two — a loss, unnamed.\nWhat stands before you is unfinished.\nIt is reaching toward wholeness.\nWhen it arrives there,\nyou and the work become one.</p>\n<div style=\"font-size: 13px; letter-spacing: 2px; color: #D4AF37\">— baaskaraa</div>\n</div>\n<div style=\"background: #1A1A1D; padding: 36px; display: flex; flex-direction: column; gap: 14px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Statement I</div>\n<p style=\"margin: 0; font-weight: 300; font-size: 20px; line-height: 1.7; white-space: pre-line\">This world searches for artists.\nBut those who step forward\nare imitators,\nrecreators,\ncareful copiers,\nshameless self-promoters,\nand those who hunger only for success.</p>\n<div style=\"font-size: 13px; letter-spacing: 2px; color: #D4AF37\">— baaskaraa</div>\n</div>\n</div>\n<figure style=\"margin: 0; display: flex; flex-direction: column; gap: 10px\"><img src=\"/_blob/036c7a1032e65d92936861ab67fdf272\" alt=\"Baskar receiving the Golden Point Award for Tamil Poetry in 2011 and in 2013\" style=\"width: 100%; display: block\"><figcaption style=\"font-size: 13px; color: #A8A8A0\">Golden Point Award for Tamil Poetry, National Arts Council, Singapore: 2011 (left) and 2013 (right), both 3rd Prize.</figcaption></figure>\n<div id=\"poems\" style=\"display: flex; flex-direction: column; gap: 24px; border-top: 1px solid #4A4A4A; padding-top: 36px\"><div style=\"display: flex; flex-direction: column; gap: 8px; max-width: 720px\"><div class=\"lbl\" style=\"color: #D4AF37\">Poems · Tamil with English</div><h3 style=\"margin: 0; font-weight: 600; font-size: clamp(24px, 2.8vw, 32px); color: #F5F5F0\">The Golden Point Award poems.</h3><p style=\"margin: 0; font-size: 16px; line-height: 1.7; color: #CFCFC8\">Contemporary art and traditional value form the basis of his poems. Ten poems from the two entries that won the Golden Point Award for Tamil Poetry, 2011 and 2013, each with its English translation.</p></div><div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 28px 20px\"><a href=\"#BK-2011-066\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/a08e24871dcc2d5a714e2e4142b789f5\" alt=\"A New Experience, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2011 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">A New Experience</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">புதிய அனுபவம்</span></a><a href=\"#BK-2011-065\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/d8b3bc9a8d1470e9fb5b63c8d5fbd80f\" alt=\"The Chola&#x27;s Throne, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2011 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">The Chola&#x27;s Throne</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">சோழனின் சிம்மாசனம்</span></a><a href=\"#BK-2011-067\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/d08cec12a0f1f8a7b275cad64371107d\" alt=\"The Moment of Death, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2011 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">The Moment of Death</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">மரணத் தருணம்</span></a><a href=\"#BK-2011-068\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/451d2afcb2ca96a963ff5a2e3c401a53\" alt=\"She, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2011 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">She</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">அவள்</span></a><a href=\"#BK-2011-069\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/111b0a4f4024edf4e0b41980a430f098\" alt=\"The Pain of Loss, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2011 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">The Pain of Loss</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">இழப்பின் வலி</span></a><a href=\"#BK-2013-070\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/b9a4d9d772a8cdc96ed4bcd883296bc5\" alt=\"Journey, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2013 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">Journey</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">பயணம்</span></a><a href=\"#BK-2013-071\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/d7d4f0a8b3b28a0a39da89aa1fa5558f\" alt=\"Collision of looks, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2013 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">Collision of looks</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">சிதறி விழுந்தன பார்வைகள்</span></a><a href=\"#BK-2013-072\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/afcbdbcff009be1a3e22d2fe2d380b5f\" alt=\"Flame, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2013 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">Flame</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">சுடர்</span></a><a href=\"#BK-2013-073\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/c68bef09df16ccd67cf7da5c238c55d8\" alt=\"Be Still, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2013 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">Be Still</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">அமைதிகொள்</span></a><a href=\"#BK-2013-074\" style=\"display: flex; flex-direction: column; gap: 10px; text-decoration: none; color: #F5F5F0; min-width: 0\"><span style=\"display: block; aspect-ratio: 4 / 3; overflow: hidden; background: #F5F1E8\"><img src=\"/_blob/081762b92070100deb1fea62864605e2\" alt=\"Release from Loss, poem by Baskar, Tamil with English\" loading=\"lazy\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: top left; display: block\"></span><span style=\"font-size: 11px; letter-spacing: 2px; color: #D4AF37\">2013 · GOLDEN POINT AWARD</span><span style=\"font-size: 17px; font-weight: 600; line-height: 1.35\">Release from Loss</span><span style=\"font-size: 15px; color: #CFCFC8; line-height: 1.4\">இழப்பிலிருந்து விடுபடுதல்</span></a></div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 40px; border-top: 1px solid #4A4A4A; padding-top: 36px\">\n<div style=\"flex: 1 1 360px; display: flex; flex-direction: column; gap: 10px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">In the literary world</div>\n<div style=\"display: flex; flex-direction: column; gap: 10px; font-size: 16px; line-height: 1.6; color: #CFCFC8\"><div style=\"padding-left: 14px; border-left: 2px solid #D4AF37\">Golden Point Award, Tamil Poetry, 3rd Prize, 2011</div><div style=\"padding-left: 14px; border-left: 2px solid #D4AF37\">Golden Point Award, Tamil Poetry, 3rd Prize, 2013 — his wife, the poet Suguna Baskar, won 1st Prize at the same ceremony</div><div style=\"padding-left: 14px; border-left: 2px solid #D4AF37\">Organising committee, World Tamil Writers Conference, Singapore, 2011</div><div style=\"padding-left: 14px; border-left: 2px solid #D4AF37\">Association of Singapore Tamil Writers: life member since 2004, committee 2006–2012</div><div style=\"padding-left: 14px; border-left: 2px solid #D4AF37\">Short Story Workshop led by Kalaimamani Prapanchan, Association of Singapore Tamil Writers, 2010</div><div style=\"padding-left: 14px; border-left: 2px solid #D4AF37\">Encouragement Prize, Tamil Short Story, 2006</div></div>\n</div>\n</div>\n</div>\n</sc-if>\n</div>\n\n<!-- lightbox -->\n<sc-if value=\"{{hasOpen}}\" hint-placeholder-val=\"{{ false }}\">\n<div role=\"dialog\" aria-modal=\"true\" aria-label=\"{{openWork.title}}\" style=\"position: fixed; inset: 0; z-index: 100; background: {{lbBg}}; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 24px; box-sizing: border-box; gap: 16px; transition: background .25s\">\n<button type=\"button\" class=\"btn-line\" onClick=\"{{closeWork}}\" style=\"position: absolute; top: 16px; right: 16px; min-height: 44px; padding: 0 18px\">CLOSE</button>\n<img src=\"{{openWork.src}}\" alt=\"{{openWork.title}}\" style=\"{{lbImgStyle}}\">\n<div style=\"text-align: center; display: flex; flex-direction: column; gap: 6px\">\n<div style=\"font-size: 20px; font-weight: 600; color: {{lbTitleColor}}\">{{openWork.title}}</div>\n<div style=\"font-size: 14px; color: {{lbMetaColor}}\">{{openWork.year}} · {{openWork.medium}}</div>\n<div style=\"font-size: 12px; letter-spacing: 2px; text-transform: uppercase; color: #D4AF37\">{{openWork.status}}</div>\n<sc-if value=\"{{openInv}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"wno-v\" href=\"#{{openInv}}\" onClick=\"{{closeWork}}\" style=\"align-self: center; margin-top: 6px\">{{openInv}} · OPEN IN THE ARCHIVE</a></sc-if>\n</div>\n<div style=\"display: flex; gap: 12px\">\n<button type=\"button\" class=\"btn-line\" onClick=\"{{prevWork}}\" style=\"min-height: 44px\">← PREV</button>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{nextWork}}\" style=\"min-height: 44px\">NEXT →</button>\n</div>\n</div>\n</sc-if>\n</section>\n\n<!-- 6 AGAM · PURAM — opening -->\n<section id=\"statement\" style=\"background: #141416; padding: 120px 24px 0\">\n<div style=\"max-width: 1000px; margin: 0 auto; display: flex; flex-direction: column; gap: 26px; align-items: center; text-align: center\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Awaken</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4vw, 48px); color: #F5F5F0\">Agam. Puram. Not two.</h2>\n<button type=\"button\" id=\"bmark\" class=\"bmark\" onClick=\"{{replayMark}}\" aria-label=\"The baaskaraa mark: one line, outward and inward. Tap to draw again.\">\n<svg viewBox=\"-270 0 962 600\" width=\"100%\" height=\"100%\" aria-hidden=\"true\">\n<defs><linearGradient id=\"bgold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#F0D27A\"></stop><stop offset=\"0.5\" stop-color=\"#D4AF37\"></stop><stop offset=\"1\" stop-color=\"#A8862A\"></stop></linearGradient></defs>\n<path d=\"M42,41 L42.0,389.0 L42.6,396.3 L43.5,403.5 L44.7,410.7 L46.1,417.8 L47.8,424.8 L49.8,431.7 L52.1,438.6 L54.6,445.3 L57.3,451.9 L60.3,458.3 L63.6,464.7 L67.1,470.9 L70.8,476.9 L74.7,482.8 L78.9,488.4 L83.3,494.0 L87.8,499.3 L92.6,504.4 L97.5,509.3 L102.6,514.0 L107.9,518.5 L113.4,522.8 L118.9,526.9 L124.7,530.7 L130.5,534.3 L136.5,537.6 L142.6,540.7 L148.8,543.5 L155.1,546.1 L161.4,548.5 L167.9,550.6 L174.3,552.4 L180.9,554.0 L187.4,555.3 L194.1,556.3 L200.7,557.1 L207.3,557.6 L213.9,557.9 L220.5,557.9 L227.1,557.6 L233.7,557.1 L240.2,556.4 L246.7,555.3 L253.1,554.1 L259.4,552.6 L265.6,550.8 L271.8,548.8 L277.8,546.6 L283.8,544.2 L289.6,541.5 L295.3,538.6 L300.9,535.5 L306.3,532.2 L311.6,528.7 L316.7,525.0 L321.7,521.1 L326.5,517.0 L331.1,512.8 L335.5,508.3 L339.8,503.8 L343.8,499.1 L347.7,494.2 L351.3,489.2 L354.8,484.1 L358.0,478.9 L361.0,473.6 L363.8,468.1 L366.4,462.6 L368.7,457.0 L370.8,451.3 L372.7,445.6 L374.4,439.8 L375.8,434.0 L377.0,428.1 L378.0,422.2 L378.7,416.3 L379.2,410.4 L379.4,404.5 L379.5,398.6 L379.3,392.8 L378.8,386.9 L378.2,381.1 L377.3,375.4 L376.2,369.7 L374.9,364.1 L373.3,358.5 L371.6,353.0 L369.6,347.6 L367.5,342.4 L365.1,337.2 L362.6,332.1 L359.8,327.2 L356.9,322.3 L353.8,317.6 L350.5,313.1 L347.1,308.7 L343.5,304.4 L339.8,300.3 L335.9,296.4 L331.9,292.6 L327.7,289.1 L323.4,285.6 L319.0,282.4 L314.5,279.4 L309.9,276.5 L305.2,273.8 L300.4,271.4 L295.6,269.1 L290.6,267.0 L285.6,265.1 L280.6,263.5 L275.5,262.0 L270.4,260.7 L265.2,259.7 L260.1,258.8 L254.9,258.2 L249.7,257.7 L244.5,257.5 L239.4,257.5 L234.2,257.6 L229.1,258.0 L224.0,258.6 L219.0,259.4 L214.0,260.3 L209.1,261.5 L204.2,262.8 L199.4,264.3 L194.7,266.0 L190.1,267.9 L185.5,270.0 L181.1,272.2 L176.8,274.6 L172.6,277.1 L168.5,279.8 L164.5,282.7 L160.7,285.7 L157.0,288.8 L153.4,292.0 L150.0,295.4 L146.8,298.9 L143.6,302.5 L140.7,306.2 L137.9,310.1 L135.2,314.0 L132.8,318.0 L130.4,322.0 L128.3,326.2 L126.3,330.4 L124.5,334.7 L122.9,339.0 L121.5,343.3 L120.2,347.7 L119.1,352.2 L118.2,356.6 L117.5,361.1 L117.0,365.5 L116.6,370.0 L116.4,374.5 L116.4,378.9 L116.5,383.3 L116.9,387.7 L117.4,392.1 L118.0,396.4 L118.9,400.7 L119.9,404.9 L121.0,409.1 L122.4,413.2 L123.8,417.2 L125.4,421.1 L127.2,425.0 L129.1,428.8 L131.2,432.5 L133.4,436.0 L135.7,439.5 L138.1,442.9 L140.7,446.2 L143.4,449.3 L146.1,452.3 L149.0,455.2 L152.0,458.0 L155.1,460.6 L158.3,463.1 L161.5,465.5 L164.8,467.7 L168.2,469.8 L171.7,471.7 L175.2,473.5 L178.8,475.1 L182.4,476.6 L186.0,478.0 L189.7,479.1 L193.4,480.2 L197.1,481.1 L200.9,481.8 L204.6,482.4 L208.4,482.8 L212.2,483.1 L215.9,483.2 L219.6,483.2 L223.3,483.1 L227.0,482.8 L230.7,482.3 L234.3,481.7 L237.8,481.0 L241.3,480.1 L244.8,479.1 L248.2,478.0 L251.5,476.7 L254.8,475.4 L258.0,473.9 L261.1,472.2 L264.2,470.5 L267.1,468.7 L270.0,466.7 L272.7,464.7 L275.4,462.5 L278.0,460.3 L280.4,458.0 L282.8,455.6 L285.0,453.1 L287.2,450.5 L289.2,447.9 L291.1,445.2 L292.9,442.4 L294.5,439.6 L296.1,436.8 L297.5,433.9 L298.8,431.0 L300.0,428.0 L301.0,425.0 L301.9,422.0 L302.7,419.0 L303.4,415.9 L304.0,412.9 L304.4,409.8 L304.7,406.8 L304.9,403.7 L304.9,400.7 L304.9,397.7 L304.7,394.7 L304.4,391.7 L304.0,388.8 L303.4,385.9 L302.8,383.1 L302.1,380.3 L301.2,377.5 L300.2,374.8 L299.2,372.2 L298.0,369.6 L296.8,367.1 L295.4,364.6 L294.0,362.2 L292.5,359.9 L290.9,357.7 L289.2,355.5 L287.5,353.5 L285.7,351.5 L283.8,349.6 L281.8,347.8 L279.8,346.1 L277.8,344.4 L275.7,342.9 L273.5,341.5 L271.3,340.1 L269.1,338.9 L266.9,337.8 L264.6,336.7 L262.3,335.8 L259.9,334.9 L257.6,334.2 L255.3,333.6 L252.9,333.0 L250.5,332.6 L248.2,332.2 L245.8,332.0 L243.5,331.8 L241.1,331.8 L238.8,331.8 L236.5,331.9 L234.3,332.2 L232.0,332.5 L229.8,332.9 L227.6,333.4 L225.5,333.9 L223.4,334.6 L221.4,335.3 L219.4,336.1 L217.4,337.0 L215.5,337.9 L213.7,339.0 L211.9,340.0 L210.2,341.2 L208.5,342.4 L206.9,343.7 L205.4,345.0 L203.9,346.3 L202.6,347.7 L201.2,349.2 L200.0,350.7 L198.8,352.2 L197.7,353.8 L196.7,355.4 L195.7,357.0 L194.9,358.6 L194.1,360.3 L193.3,361.9 L192.7,363.6 L192.1,365.3 L191.6,367.0 L191.2,368.7 L190.9,370.4 L190.6,372.1 L190.4,373.8 L190.3,375.5 L190.2,377.1 L190.3,378.8 L190.3,380.4 L190.5,382.0 L190.7,383.6 L191.0,385.1 L191.3,386.7 L191.7,388.2 L192.2,389.6 L192.7,391.0 L193.3,392.4 L193.9,393.7 L194.6,395.0 L195.3,396.3 L196.1,397.5 L196.9,398.6 L197.7,399.7 L198.6,400.8 L199.5,401.8 L200.4,402.7 L201.4,403.6 L202.4,404.5 L203.4,405.3 L204.4,406.0 L205.5,406.7 L206.6,407.3 L207.6,407.9 L208.7,408.4 L209.8,408.8 L210.9,409.2 L212.0,409.6 L213.1,409.8 L214.2,410.1 L215.3,410.3 L216.4,410.4 L217.4,410.5 L218.5,410.5 L219.5,410.5 L220.6,410.4 L221.6,410.3 L222.5,410.1 L223.5,409.9 L224.4,409.7 L225.3,409.4 L226.2,409.1 L227.0,408.7 L227.8,408.3 L228.6,407.9 L229.3,407.5 L230.0,407.0 L230.7,406.5 L231.3,405.9 L231.9,405.4 L232.4,404.8 L232.9,404.2 L233.4,403.6 L233.8,403.0 L234.2,402.4 L234.5,401.8 L234.8,401.1 L235.1,400.5 L235.3,399.8 L235.5,399.2 L235.6,398.6 L235.7,397.9 L235.8,397.3 L235.8,396.7 L235.8,396.1 L235.7,395.5 L235.6,394.9 L235.5,394.4 L235.3,393.8 L235.1,393.3 L234.9,392.8 L234.7,392.3 L234.4,391.9 L234.1,391.5 L233.8,391.1 L233.4,390.7 L233.0,390.4 L232.6,390.1 L232.2,389.9 L231.8,389.6 L231.4,389.4 L230.9,389.3 L230.5,389.2\" fill=\"none\" stroke=\"#232327\" stroke-width=\"34\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>\n<path d=\"M42,41 L42.0,389.0 L42.6,396.3 L43.5,403.5 L44.7,410.7 L46.1,417.8 L47.8,424.8 L49.8,431.7 L52.1,438.6 L54.6,445.3 L57.3,451.9 L60.3,458.3 L63.6,464.7 L67.1,470.9 L70.8,476.9 L74.7,482.8 L78.9,488.4 L83.3,494.0 L87.8,499.3 L92.6,504.4 L97.5,509.3 L102.6,514.0 L107.9,518.5 L113.4,522.8 L118.9,526.9 L124.7,530.7 L130.5,534.3 L136.5,537.6 L142.6,540.7 L148.8,543.5 L155.1,546.1 L161.4,548.5 L167.9,550.6 L174.3,552.4 L180.9,554.0 L187.4,555.3 L194.1,556.3 L200.7,557.1 L207.3,557.6 L213.9,557.9 L220.5,557.9 L227.1,557.6 L233.7,557.1 L240.2,556.4 L246.7,555.3 L253.1,554.1 L259.4,552.6 L265.6,550.8 L271.8,548.8 L277.8,546.6 L283.8,544.2 L289.6,541.5 L295.3,538.6 L300.9,535.5 L306.3,532.2 L311.6,528.7 L316.7,525.0 L321.7,521.1 L326.5,517.0 L331.1,512.8 L335.5,508.3 L339.8,503.8 L343.8,499.1 L347.7,494.2 L351.3,489.2 L354.8,484.1 L358.0,478.9 L361.0,473.6 L363.8,468.1 L366.4,462.6 L368.7,457.0 L370.8,451.3 L372.7,445.6 L374.4,439.8 L375.8,434.0 L377.0,428.1 L378.0,422.2 L378.7,416.3 L379.2,410.4 L379.4,404.5 L379.5,398.6 L379.3,392.8 L378.8,386.9 L378.2,381.1 L377.3,375.4 L376.2,369.7 L374.9,364.1 L373.3,358.5 L371.6,353.0 L369.6,347.6 L367.5,342.4 L365.1,337.2 L362.6,332.1 L359.8,327.2 L356.9,322.3 L353.8,317.6 L350.5,313.1 L347.1,308.7 L343.5,304.4 L339.8,300.3 L335.9,296.4 L331.9,292.6 L327.7,289.1 L323.4,285.6 L319.0,282.4 L314.5,279.4 L309.9,276.5 L305.2,273.8 L300.4,271.4 L295.6,269.1 L290.6,267.0 L285.6,265.1 L280.6,263.5 L275.5,262.0 L270.4,260.7 L265.2,259.7 L260.1,258.8 L254.9,258.2 L249.7,257.7 L244.5,257.5 L239.4,257.5 L234.2,257.6 L229.1,258.0 L224.0,258.6 L219.0,259.4 L214.0,260.3 L209.1,261.5 L204.2,262.8 L199.4,264.3 L194.7,266.0 L190.1,267.9 L185.5,270.0 L181.1,272.2 L176.8,274.6 L172.6,277.1 L168.5,279.8 L164.5,282.7 L160.7,285.7 L157.0,288.8 L153.4,292.0 L150.0,295.4 L146.8,298.9 L143.6,302.5 L140.7,306.2 L137.9,310.1 L135.2,314.0 L132.8,318.0 L130.4,322.0 L128.3,326.2 L126.3,330.4 L124.5,334.7 L122.9,339.0 L121.5,343.3 L120.2,347.7 L119.1,352.2 L118.2,356.6 L117.5,361.1 L117.0,365.5 L116.6,370.0 L116.4,374.5 L116.4,378.9 L116.5,383.3 L116.9,387.7 L117.4,392.1 L118.0,396.4 L118.9,400.7 L119.9,404.9 L121.0,409.1 L122.4,413.2 L123.8,417.2 L125.4,421.1 L127.2,425.0 L129.1,428.8 L131.2,432.5 L133.4,436.0 L135.7,439.5 L138.1,442.9 L140.7,446.2 L143.4,449.3 L146.1,452.3 L149.0,455.2 L152.0,458.0 L155.1,460.6 L158.3,463.1 L161.5,465.5 L164.8,467.7 L168.2,469.8 L171.7,471.7 L175.2,473.5 L178.8,475.1 L182.4,476.6 L186.0,478.0 L189.7,479.1 L193.4,480.2 L197.1,481.1 L200.9,481.8 L204.6,482.4 L208.4,482.8 L212.2,483.1 L215.9,483.2 L219.6,483.2 L223.3,483.1 L227.0,482.8 L230.7,482.3 L234.3,481.7 L237.8,481.0 L241.3,480.1 L244.8,479.1 L248.2,478.0 L251.5,476.7 L254.8,475.4 L258.0,473.9 L261.1,472.2 L264.2,470.5 L267.1,468.7 L270.0,466.7 L272.7,464.7 L275.4,462.5 L278.0,460.3 L280.4,458.0 L282.8,455.6 L285.0,453.1 L287.2,450.5 L289.2,447.9 L291.1,445.2 L292.9,442.4 L294.5,439.6 L296.1,436.8 L297.5,433.9 L298.8,431.0 L300.0,428.0 L301.0,425.0 L301.9,422.0 L302.7,419.0 L303.4,415.9 L304.0,412.9 L304.4,409.8 L304.7,406.8 L304.9,403.7 L304.9,400.7 L304.9,397.7 L304.7,394.7 L304.4,391.7 L304.0,388.8 L303.4,385.9 L302.8,383.1 L302.1,380.3 L301.2,377.5 L300.2,374.8 L299.2,372.2 L298.0,369.6 L296.8,367.1 L295.4,364.6 L294.0,362.2 L292.5,359.9 L290.9,357.7 L289.2,355.5 L287.5,353.5 L285.7,351.5 L283.8,349.6 L281.8,347.8 L279.8,346.1 L277.8,344.4 L275.7,342.9 L273.5,341.5 L271.3,340.1 L269.1,338.9 L266.9,337.8 L264.6,336.7 L262.3,335.8 L259.9,334.9 L257.6,334.2 L255.3,333.6 L252.9,333.0 L250.5,332.6 L248.2,332.2 L245.8,332.0 L243.5,331.8 L241.1,331.8 L238.8,331.8 L236.5,331.9 L234.3,332.2 L232.0,332.5 L229.8,332.9 L227.6,333.4 L225.5,333.9 L223.4,334.6 L221.4,335.3 L219.4,336.1 L217.4,337.0 L215.5,337.9 L213.7,339.0 L211.9,340.0 L210.2,341.2 L208.5,342.4 L206.9,343.7 L205.4,345.0 L203.9,346.3 L202.6,347.7 L201.2,349.2 L200.0,350.7 L198.8,352.2 L197.7,353.8 L196.7,355.4 L195.7,357.0 L194.9,358.6 L194.1,360.3 L193.3,361.9 L192.7,363.6 L192.1,365.3 L191.6,367.0 L191.2,368.7 L190.9,370.4 L190.6,372.1 L190.4,373.8 L190.3,375.5 L190.2,377.1 L190.3,378.8 L190.3,380.4 L190.5,382.0 L190.7,383.6 L191.0,385.1 L191.3,386.7 L191.7,388.2 L192.2,389.6 L192.7,391.0 L193.3,392.4 L193.9,393.7 L194.6,395.0 L195.3,396.3 L196.1,397.5 L196.9,398.6 L197.7,399.7 L198.6,400.8 L199.5,401.8 L200.4,402.7 L201.4,403.6 L202.4,404.5 L203.4,405.3 L204.4,406.0 L205.5,406.7 L206.6,407.3 L207.6,407.9 L208.7,408.4 L209.8,408.8 L210.9,409.2 L212.0,409.6 L213.1,409.8 L214.2,410.1 L215.3,410.3 L216.4,410.4 L217.4,410.5 L218.5,410.5 L219.5,410.5 L220.6,410.4 L221.6,410.3 L222.5,410.1 L223.5,409.9 L224.4,409.7 L225.3,409.4 L226.2,409.1 L227.0,408.7 L227.8,408.3 L228.6,407.9 L229.3,407.5 L230.0,407.0 L230.7,406.5 L231.3,405.9 L231.9,405.4 L232.4,404.8 L232.9,404.2 L233.4,403.6 L233.8,403.0 L234.2,402.4 L234.5,401.8 L234.8,401.1 L235.1,400.5 L235.3,399.8 L235.5,399.2 L235.6,398.6 L235.7,397.9 L235.8,397.3 L235.8,396.7 L235.8,396.1 L235.7,395.5 L235.6,394.9 L235.5,394.4 L235.3,393.8 L235.1,393.3 L234.9,392.8 L234.7,392.3 L234.4,391.9 L234.1,391.5 L233.8,391.1 L233.4,390.7 L233.0,390.4 L232.6,390.1 L232.2,389.9 L231.8,389.6 L231.4,389.4 L230.9,389.3 L230.5,389.2\" pathLength=\"1\" fill=\"none\" stroke=\"url(#bgold)\" stroke-width=\"34\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke-dasharray: 1; stroke-dashoffset: {{markOffF}}; transition: {{markTransF}}\"></path>\n<path d=\"M230.5,389.2 L230.9,389.3 L231.4,389.4 L231.8,389.6 L232.2,389.9 L232.6,390.1 L233.0,390.4 L233.4,390.7 L233.8,391.1 L234.1,391.5 L234.4,391.9 L234.7,392.3 L234.9,392.8 L235.1,393.3 L235.3,393.8 L235.5,394.4 L235.6,394.9 L235.7,395.5 L235.8,396.1 L235.8,396.7 L235.8,397.3 L235.7,397.9 L235.6,398.6 L235.5,399.2 L235.3,399.8 L235.1,400.5 L234.8,401.1 L234.5,401.8 L234.2,402.4 L233.8,403.0 L233.4,403.6 L232.9,404.2 L232.4,404.8 L231.9,405.4 L231.3,405.9 L230.7,406.5 L230.0,407.0 L229.3,407.5 L228.6,407.9 L227.8,408.3 L227.0,408.7 L226.2,409.1 L225.3,409.4 L224.4,409.7 L223.5,409.9 L222.5,410.1 L221.6,410.3 L220.6,410.4 L219.5,410.5 L218.5,410.5 L217.4,410.5 L216.4,410.4 L215.3,410.3 L214.2,410.1 L213.1,409.8 L212.0,409.6 L210.9,409.2 L209.8,408.8 L208.7,408.4 L207.6,407.9 L206.6,407.3 L205.5,406.7 L204.4,406.0 L203.4,405.3 L202.4,404.5 L201.4,403.6 L200.4,402.7 L199.5,401.8 L198.6,400.8 L197.7,399.7 L196.9,398.6 L196.1,397.5 L195.3,396.3 L194.6,395.0 L193.9,393.7 L193.3,392.4 L192.7,391.0 L192.2,389.6 L191.7,388.2 L191.3,386.7 L191.0,385.1 L190.7,383.6 L190.5,382.0 L190.3,380.4 L190.3,378.8 L190.2,377.1 L190.3,375.5 L190.4,373.8 L190.6,372.1 L190.9,370.4 L191.2,368.7 L191.6,367.0 L192.1,365.3 L192.7,363.6 L193.3,361.9 L194.1,360.3 L194.9,358.6 L195.7,357.0 L196.7,355.4 L197.7,353.8 L198.8,352.2 L200.0,350.7 L201.2,349.2 L202.6,347.7 L203.9,346.3 L205.4,345.0 L206.9,343.7 L208.5,342.4 L210.2,341.2 L211.9,340.0 L213.7,339.0 L215.5,337.9 L217.4,337.0 L219.4,336.1 L221.4,335.3 L223.4,334.6 L225.5,333.9 L227.6,333.4 L229.8,332.9 L232.0,332.5 L234.3,332.2 L236.5,331.9 L238.8,331.8 L241.1,331.8 L243.5,331.8 L245.8,332.0 L248.2,332.2 L250.5,332.6 L252.9,333.0 L255.3,333.6 L257.6,334.2 L259.9,334.9 L262.3,335.8 L264.6,336.7 L266.9,337.8 L269.1,338.9 L271.3,340.1 L273.5,341.5 L275.7,342.9 L277.8,344.4 L279.8,346.1 L281.8,347.8 L283.8,349.6 L285.7,351.5 L287.5,353.5 L289.2,355.5 L290.9,357.7 L292.5,359.9 L294.0,362.2 L295.4,364.6 L296.8,367.1 L298.0,369.6 L299.2,372.2 L300.2,374.8 L301.2,377.5 L302.1,380.3 L302.8,383.1 L303.4,385.9 L304.0,388.8 L304.4,391.7 L304.7,394.7 L304.9,397.7 L304.9,400.7 L304.9,403.7 L304.7,406.8 L304.4,409.8 L304.0,412.9 L303.4,415.9 L302.7,419.0 L301.9,422.0 L301.0,425.0 L300.0,428.0 L298.8,431.0 L297.5,433.9 L296.1,436.8 L294.5,439.6 L292.9,442.4 L291.1,445.2 L289.2,447.9 L287.2,450.5 L285.0,453.1 L282.8,455.6 L280.4,458.0 L278.0,460.3 L275.4,462.5 L272.7,464.7 L270.0,466.7 L267.1,468.7 L264.2,470.5 L261.1,472.2 L258.0,473.9 L254.8,475.4 L251.5,476.7 L248.2,478.0 L244.8,479.1 L241.3,480.1 L237.8,481.0 L234.3,481.7 L230.7,482.3 L227.0,482.8 L223.3,483.1 L219.6,483.2 L215.9,483.2 L212.2,483.1 L208.4,482.8 L204.6,482.4 L200.9,481.8 L197.1,481.1 L193.4,480.2 L189.7,479.1 L186.0,478.0 L182.4,476.6 L178.8,475.1 L175.2,473.5 L171.7,471.7 L168.2,469.8 L164.8,467.7 L161.5,465.5 L158.3,463.1 L155.1,460.6 L152.0,458.0 L149.0,455.2 L146.1,452.3 L143.4,449.3 L140.7,446.2 L138.1,442.9 L135.7,439.5 L133.4,436.0 L131.2,432.5 L129.1,428.8 L127.2,425.0 L125.4,421.1 L123.8,417.2 L122.4,413.2 L121.0,409.1 L119.9,404.9 L118.9,400.7 L118.0,396.4 L117.4,392.1 L116.9,387.7 L116.5,383.3 L116.4,378.9 L116.4,374.5 L116.6,370.0 L117.0,365.5 L117.5,361.1 L118.2,356.6 L119.1,352.2 L120.2,347.7 L121.5,343.3 L122.9,339.0 L124.5,334.7 L126.3,330.4 L128.3,326.2 L130.4,322.0 L132.8,318.0 L135.2,314.0 L137.9,310.1 L140.7,306.2 L143.6,302.5 L146.8,298.9 L150.0,295.4 L153.4,292.0 L157.0,288.8 L160.7,285.7 L164.5,282.7 L168.5,279.8 L172.6,277.1 L176.8,274.6 L181.1,272.2 L185.5,270.0 L190.1,267.9 L194.7,266.0 L199.4,264.3 L204.2,262.8 L209.1,261.5 L214.0,260.3 L219.0,259.4 L224.0,258.6 L229.1,258.0 L234.2,257.6 L239.4,257.5 L244.5,257.5 L249.7,257.7 L254.9,258.2 L260.1,258.8 L265.2,259.7 L270.4,260.7 L275.5,262.0 L280.6,263.5 L285.6,265.1 L290.6,267.0 L295.6,269.1 L300.4,271.4 L305.2,273.8 L309.9,276.5 L314.5,279.4 L319.0,282.4 L323.4,285.6 L327.7,289.1 L331.9,292.6 L335.9,296.4 L339.8,300.3 L343.5,304.4 L347.1,308.7 L350.5,313.1 L353.8,317.6 L356.9,322.3 L359.8,327.2 L362.6,332.1 L365.1,337.2 L367.5,342.4 L369.6,347.6 L371.6,353.0 L373.3,358.5 L374.9,364.1 L376.2,369.7 L377.3,375.4 L378.2,381.1 L378.8,386.9 L379.3,392.8 L379.5,398.6 L379.4,404.5 L379.2,410.4 L378.7,416.3 L378.0,422.2 L377.0,428.1 L375.8,434.0 L374.4,439.8 L372.7,445.6 L370.8,451.3 L368.7,457.0 L366.4,462.6 L363.8,468.1 L361.0,473.6 L358.0,478.9 L354.8,484.1 L351.3,489.2 L347.7,494.2 L343.8,499.1 L339.8,503.8 L335.5,508.3 L331.1,512.8 L326.5,517.0 L321.7,521.1 L316.7,525.0 L311.6,528.7 L306.3,532.2 L300.9,535.5 L295.3,538.6 L289.6,541.5 L283.8,544.2 L277.8,546.6 L271.8,548.8 L265.6,550.8 L259.4,552.6 L253.1,554.1 L246.7,555.3 L240.2,556.4 L233.7,557.1 L227.1,557.6 L220.5,557.9 L213.9,557.9 L207.3,557.6 L200.7,557.1 L194.1,556.3 L187.4,555.3 L180.9,554.0 L174.3,552.4 L167.9,550.6 L161.4,548.5 L155.1,546.1 L148.8,543.5 L142.6,540.7 L136.5,537.6 L130.5,534.3 L124.7,530.7 L118.9,526.9 L113.4,522.8 L107.9,518.5 L102.6,514.0 L97.5,509.3 L92.6,504.4 L87.8,499.3 L83.3,494.0 L78.9,488.4 L74.7,482.8 L70.8,476.9 L67.1,470.9 L63.6,464.7 L60.3,458.3 L57.3,451.9 L54.6,445.3 L52.1,438.6 L49.8,431.7 L47.8,424.8 L46.1,417.8 L44.7,410.7 L43.5,403.5 L42.6,396.3 L42.0,389.0 L42,41\" pathLength=\"1\" fill=\"none\" stroke=\"url(#bgold)\" stroke-width=\"34\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke-dasharray: 1; stroke-dashoffset: {{markOffR}}; transition: {{markTransR}}\"></path>\n</svg>\n<span class=\"bm-l bm-puram\" style=\"opacity: {{markOp1}}; transition: {{markTransP}}\">PURAM<br><em>out to the world</em></span>\n<span class=\"bm-l bm-agam\" style=\"opacity: {{markOp2}}; transition: {{markTransA}}\">AGAM<br><em>into the source</em></span>\n</button>\n<div style=\"font-size: 11px; letter-spacing: 3px; color: #6E6E68; margin-top: -14px\">{{markHint}}</div>\n<div style=\"color: #D4AF37; font-size: 22px; font-weight: 300; opacity: {{markOp3}}; transition: {{markTrans3}}\">One unbroken line, inward and outward.</div>\n<div style=\"display: flex; flex-wrap: wrap; justify-content: center; gap: 14px\">\n<a class=\"btn-line\" href=\"#agam\">AGAM · TO MYSELF</a>\n<a class=\"btn-line\" href=\"#puram\">PURAM · TO ALL</a>\n</div>\n<div style=\"width: 100%; border-top: 1px solid #3A3A3A\"></div>\n</div>\n</section>\n\n<!-- 6a AGAM -->\n<section id=\"agam\" style=\"background: #141416; padding: 120px 0 110px\">\n<div style=\"max-width: 1200px; margin: 0 auto; padding: 0 24px; display: flex; flex-direction: column; gap: 12px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Agam · to myself</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4vw, 48px); color: #F5F5F0\">Into the source.</h2>\n<div style=\"font-size: 22px; color: #D4AF37; font-weight: 300\">I become still.</div>\n<div style=\"font-size: 16px; color: #CFCFC8; font-weight: 300\">Thavam, 2010–2018. Naadham நாதம், since. Swipe the path.</div>\n</div>\n<div style=\"margin-top: 44px; display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 24px 24px; box-sizing: border-box\">\n<sc-for list=\"{{journey}}\" as=\"j\" hint-placeholder-count=\"7\">\n<div style=\"flex: 0 0 280px; scroll-snap-align: start; display: flex; flex-direction: column; gap: 12px\">\n<img src=\"{{j.src}}\" alt=\"{{j.alt}}\" style=\"width: 280px; height: 380px; object-fit: cover; object-position: {{j.pos}}; display: block; background: #1A1A1D\">\n<div style=\"font-size: 12px; letter-spacing: 3px; color: #D4AF37; text-transform: uppercase\">{{j.tag}}</div>\n<div style=\"font-size: 21px; font-weight: 600; color: #F5F5F0\">{{j.title}}</div>\n<div style=\"font-size: 14px; line-height: 1.6; color: #A8A8A0\">{{j.line}}</div>\n</div>\n</sc-for>\n<div style=\"flex: 0 0 280px; scroll-snap-align: start; display: flex; flex-direction: column; gap: 12px\">\n<div style=\"width: 280px; height: 380px; background: #1A1A1D; border: 1px solid #3A3A3A; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; box-sizing: border-box\">\n<div style=\"font-weight: 200; font-size: 64px; letter-spacing: 6px; line-height: 1.05; color: #D4AF37; text-align: center\">NAA<br>DHAM</div>\n<div style=\"font-size: 20px; color: #D4AF37\">நாதம்</div>\n</div>\n<div style=\"font-size: 12px; letter-spacing: 3px; color: #D4AF37\">2018</div>\n<div style=\"font-size: 21px; font-weight: 600; color: #F5F5F0\">The inner sound</div>\n<div style=\"font-size: 14px; line-height: 1.6; color: #A8A8A0\">It came, and it stays.</div>\n</div>\n</div>\n<div style=\"max-width: 900px; margin: 56px auto 0; padding: 0 24px; text-align: center; display: flex; flex-direction: column; gap: 18px; align-items: center\">\n<p style=\"margin: 0; font-weight: 300; font-size: clamp(20px, 2.4vw, 28px); line-height: 1.6; color: #F5F5F0\">The inner sound stays. It pulls everything toward oneness, and calms the mind to a thoughtless state.</p>\n<div style=\"font-size: 14px; letter-spacing: 2px; color: #D4AF37\">— baaskaraa</div>\n</div>\n</section>\n\n<!-- 7 PURAM -->\n<section id=\"puram\" style=\"background: #F5F5F0; color: #1A1A1D; padding: 120px 0 110px\">\n<div style=\"max-width: 1200px; margin: 0 auto; padding: 0 24px; display: flex; flex-direction: column; gap: 12px\">\n<div class=\"lbl\" style=\"color: #8A6D12\">Puram · to all</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4vw, 48px)\">Out to the world.</h2>\n<div style=\"font-size: 22px; color: #8A6D12; font-weight: 300\">We become one.</div>\n<div style=\"font-size: 16px; color: #5A5A5A; font-weight: 300\">Aalam, since 2014. Village to world. Swipe the path.</div>\n</div>\n<div style=\"margin-top: 44px; display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 24px 24px; box-sizing: border-box\">\n<sc-for list=\"{{outward}}\" as=\"j\" hint-placeholder-count=\"6\">\n<div style=\"flex: 0 0 280px; scroll-snap-align: start; display: flex; flex-direction: column; gap: 12px\">\n<img src=\"{{j.src}}\" alt=\"{{j.alt}}\" style=\"width: 280px; height: 380px; object-fit: {{j.fit}}; object-position: {{j.pos}}; display: block; background: #FFFFFF\">\n<div style=\"font-size: 12px; letter-spacing: 3px; color: #8A6D12; text-transform: uppercase\">{{j.tag}}</div>\n<div style=\"font-size: 21px; font-weight: 600; color: #1A1A1D\">{{j.title}}</div>\n<div style=\"font-size: 14px; line-height: 1.6; color: #5A5A5A\">{{j.line}}</div>\n</div>\n</sc-for>\n<div style=\"flex: 0 0 280px; scroll-snap-align: start; display: flex; flex-direction: column; gap: 12px\">\n<div style=\"width: 280px; height: 380px; background: #FFFFFF; border: 1px solid #D8D8D0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; box-sizing: border-box\">\n<div style=\"font-weight: 200; font-size: 64px; letter-spacing: 6px; color: #8A6D12\">AALAM</div>\n<div style=\"font-size: 20px; color: #8A6D12\">ஆலம்</div>\n</div>\n<div style=\"font-size: 12px; letter-spacing: 3px; color: #8A6D12\">NEXT</div>\n<div style=\"font-size: 21px; font-weight: 600; color: #1A1A1D\">Anyone can join</div>\n<div style=\"font-size: 14px; line-height: 1.6; color: #5A5A5A\">It grows the way the tree grows.</div>\n</div>\n</div>\n<div style=\"max-width: 900px; margin: 56px auto 0; padding: 0 24px; text-align: center; display: flex; flex-direction: column; gap: 18px; align-items: center\">\n<p style=\"margin: 0; font-weight: 300; font-size: clamp(20px, 2.4vw, 28px); line-height: 1.6; color: #1A1A1D\">Aalam, the banyan. Its branches send down roots that become new trunks, until one tree shelters a whole village.</p>\n<div style=\"font-size: 14px; letter-spacing: 2px; color: #8A6D12\">— baaskaraa</div>\n<a class=\"btn-gold\" href=\"mailto:studio@baaskaraa.com?subject=%5BEnquiry%5D%20Join%20Aalam\">JOIN AALAM</a>\n</div>\n</section>\n\n\n\n<!-- 7b ARCHIVE -->\n<section id=\"archive\" style=\"background: #1A1A1D; padding: 120px 24px\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 40px\">\n<div style=\"display: flex; flex-direction: column; gap: 10px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Archive</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4vw, 48px); color: #F5F5F0\">For curators, writers and press.</h2>\n<div style=\"font-size: 18px; color: #CFCFC8; font-weight: 300\">Everything needed to study, write about or present the work.</div>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px\">\n<div style=\"border: 1px solid #3A3A3A; border-top: 3px solid #D4AF37; padding: 32px; display: flex; flex-direction: column; gap: 14px\">\n<div id=\"archive-kit\" style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37\">Open to all</div>\n<div style=\"font-size: 24px; font-weight: 600; color: #F5F5F0\">Press kit</div>\n<ul style=\"margin: 0; padding-left: 18px; font-size: 15px; line-height: 1.9; color: #CFCFC8\">\n<li>Biography, short and long</li>\n<li>CV (PDF)</li>\n<li>Portraits and key works, high resolution</li>\n<li>Awards with certificates</li>\n<li>Major projects and press clippings</li>\n</ul>\n<a class=\"btn-gold\" href=\"https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/presskit/baaskaraa-press-kit.pdf\" target=\"_blank\" rel=\"noopener\" data-bk-track=\"press-kit\" style=\"align-self: flex-start; margin-top: auto\">DOWNLOAD PRESS KIT</a>\n<div class=\"bk-who\" style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; font-size: 12px; color: #8A8A84\"><span>I'm a (optional):</span><button type=\"button\" data-bk-who=\"press\" style=\"background: none; border: 0; padding: 0; font: inherit; font-size: 12px; letter-spacing: 1px; color: #D4AF37; cursor: pointer\">press</button><button type=\"button\" data-bk-who=\"curator\" style=\"background: none; border: 0; padding: 0; font: inherit; font-size: 12px; letter-spacing: 1px; color: #D4AF37; cursor: pointer\">curator</button><button type=\"button\" data-bk-who=\"collector\" style=\"background: none; border: 0; padding: 0; font: inherit; font-size: 12px; letter-spacing: 1px; color: #D4AF37; cursor: pointer\">collector</button><button type=\"button\" data-bk-who=\"artist\" style=\"background: none; border: 0; padding: 0; font: inherit; font-size: 12px; letter-spacing: 1px; color: #D4AF37; cursor: pointer\">artist</button><button type=\"button\" data-bk-who=\"other\" style=\"background: none; border: 0; padding: 0; font: inherit; font-size: 12px; letter-spacing: 1px; color: #D4AF37; cursor: pointer\">other</button></div>\n</div>\n<div style=\"border: 1px solid #3A3A3A; border-top: 3px solid #D4AF37; padding: 32px; display: flex; flex-direction: column; gap: 14px\">\n<div id=\"archive-full\" style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37\">By invitation</div>\n<div style=\"font-size: 24px; font-weight: 600; color: #F5F5F0\">Private Viewing Room</div>\n<ul style=\"margin: 0; padding-left: 18px; font-size: 15px; line-height: 1.9; color: #CFCFC8\">\n<li>Proposals and projects in development</li>\n<li>Works in progress and unseen works</li>\n<li>Full plans, budgets and timelines</li>\n<li>A studio visit, in Singapore or India</li>\n</ul>\n<div style=\"font-size: 14px; line-height: 1.7; color: #A8A8A0\">Shared one to one, after a conversation.</div>\n<a class=\"btn-line\" href=\"mailto:studio@baaskaraa.com?subject=%5BEnquiry%5D%20Private%20Viewing%20Room\" style=\"align-self: flex-start; margin-top: auto\">START A CONVERSATION</a>\n</div>\n</div>\n<div id=\"bk-archive-view\" data-bk-keep=\"\"></div>\n</div>\n</section>\n\n<!-- 8 ENGAGE -->\n<section id=\"engage\" style=\"background: #F5F5F0; color: #1A1A1D; padding: 120px 24px\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 48px\">\n<div style=\"display: flex; flex-direction: column; gap: 10px\">\n<div class=\"lbl\" style=\"color: #8A6D12\">Engage</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(30px, 3.6vw, 44px)\">Collect, commission, visit.</h2>\n<div style=\"font-size: 17px; color: #5A5A5A\">Direct with the studio. No intermediaries.</div>\n</div>\n\n<div class=\"aw-split eg-4\">\n<sc-for list=\"{{egPanels}}\" as=\"p\" hint-placeholder-count=\"4\">\n<div class=\"aw-col\">\n<div class=\"aw-panel\" aria-label=\"{{p.name}} slideshow\">\n<sc-for list=\"{{p.slides}}\" as=\"s\" hint-placeholder-count=\"4\">\n<sc-if value=\"{{s.blur}}\" hint-placeholder-val=\"{{ false }}\"><img src=\"{{s.src}}\" alt=\"\" aria-hidden=\"true\" loading=\"lazy\" style=\"opacity: {{s.bop}}; filter: blur(22px) brightness(0.45); transform: scale(1.25)\"></sc-if>\n<sc-if value=\"{{s.isImg}}\" hint-placeholder-val=\"{{ true }}\"><img src=\"{{s.src}}\" alt=\"{{s.label}}\" loading=\"lazy\" style=\"opacity: {{s.op}}; object-fit: {{s.fit}}; object-position: {{s.pos}}; transform: {{s.zoom}}\"></sc-if>\n<sc-if value=\"{{s.isVid}}\" hint-placeholder-val=\"{{ false }}\"><video src=\"{{s.src}}\" poster=\"{{s.poster}}\" muted=\"\" loop=\"\" playsinline=\"\" autoplay=\"\" preload=\"metadata\" style=\"position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; opacity: {{s.op}}; transition: opacity 1.4s ease\"></video></sc-if>\n</sc-for>\n<div style=\"position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.88) 100%); pointer-events: none\"></div>\n<div style=\"position: absolute; top: 18px; left: 20px; right: 20px; display: flex; justify-content: space-between; align-items: center; pointer-events: none\">\n<div style=\"font-size: 11px; letter-spacing: 3px; color: #CFCFC8\">{{p.no}}</div>\n<div style=\"font-size: 11px; letter-spacing: 3px; color: #CFCFC8\">{{p.pos}}</div>\n</div>\n<sc-if value=\"{{p.paused}}\" hint-placeholder-val=\"{{ false }}\">\n<button type=\"button\" class=\"aw-play\" onClick=\"{{p.toggle}}\" aria-label=\"Play {{p.name}}\">▶</button>\n</sc-if>\n<div style=\"position: absolute; left: 20px; right: 20px; bottom: 20px; display: flex; flex-direction: column; gap: 10px\">\n<div style=\"font-weight: 200; font-size: clamp(30px, 3vw, 44px); letter-spacing: 0.08em; line-height: 1; color: #F5F5F0\">{{p.name}}</div>\n<div style=\"display: flex; align-items: flex-end; gap: 12px\">\n<div style=\"flex: 1; min-width: 0; font-size: 13px; line-height: 1.45; color: #E8E6DF\">{{p.caption}}</div>\n<button type=\"button\" class=\"aw-mini\" onClick=\"{{p.toggle}}\" aria-label=\"{{p.toggleAria}}\">{{p.toggleIcon}}</button>\n</div>\n<div style=\"display: flex; gap: 4px\">\n<sc-for list=\"{{p.dots}}\" as=\"d\" hint-placeholder-count=\"5\">\n<span style=\"flex: 1; height: 2px; background: {{d.bg}}\"></span>\n</sc-for>\n</div>\n</div>\n</div>\n<div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 10px\">\n<a class=\"btn-gold\" href=\"{{p.href}}\" style=\"min-height: 46px; padding: 0 20px; font-size: 12px\">{{p.cta}}</a>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{p.toggleMore}}\" style=\"min-height: 46px; padding: 0 16px; font-size: 12px; color: #8A6D12; border-color: #8A6D12\">{{p.moreLabel}}</button>\n</div>\n</div>\n</sc-for>\n</div>\n<div id=\"eg-detail\" style=\"scroll-margin-top: 80px; display: flex; flex-direction: column; gap: 0\">\n<sc-if value=\"{{egShowCollect}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-direction: column; gap: 14px; border-top: 3px solid #D4AF37; background: #FFFFFF; padding: 28px\">\n<div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #8A6D12; font-weight: 600\">Collect · ways in</div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px\">\n<sc-for list=\"{{tiers}}\" as=\"t\" hint-placeholder-count=\"4\">\n<div style=\"background: #FFFFFF; border: 1px solid #E8E8E8; border-top: 3px solid #D4AF37; padding: 28px; display: flex; flex-direction: column; gap: 10px\"><div style=\"font-size: 19px; font-weight: 600\">{{t.name}}</div><div style=\"font-size: 14px; line-height: 1.6; color: #4A4A4A\">{{t.line}}</div></div>\n</sc-for>\n</div>\n<span style=\"font-size: 14px; color: #5A5A5A\">Every work signed, with certificate of authenticity · crated, insured and shipped from Singapore or Chennai.</span>\n</div>\n</sc-if>\n<sc-if value=\"{{egShowPatron}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"background: #1A1A1D; color: #F5F5F0; padding: 32px; display: flex; flex-wrap: wrap; gap: 24px 40px\">\n<div style=\"flex: 1 1 380px; display: flex; flex-direction: column; gap: 10px\">\n<div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">Founding patrons · [12] places</div>\n<div style=\"font-size: 22px; font-weight: 600\">[Series name], the first series in two decades.</div>\n<div style=\"font-size: 15px; line-height: 1.7; color: #CFCFC8\">A small circle who support the series from its beginning.</div>\n</div>\n<ul style=\"flex: 1 1 280px; margin: 0; padding-left: 18px; font-size: 15px; line-height: 2; color: #CFCFC8\"><li>First choice of works, before public release</li><li>Name in the exhibition catalogue</li><li>A studio evening with the artist</li><li>[A signed print]</li></ul>\n</div>\n</sc-if>\n<sc-if value=\"{{egShowCommission}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"border-top: 3px solid #D4AF37; background: #FFFFFF; padding: 28px; font-size: 15px; line-height: 1.7; color: #3A3A3A\">Portraits from life or sitting, and realistic oil on canvas up to 240 cm. Painting, sculpture and work for architecture.</div>\n</sc-if>\n<sc-if value=\"{{egShowVisit}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"border-top: 3px solid #D4AF37; background: #FFFFFF; padding: 28px; font-size: 15px; line-height: 1.7; color: #3A3A3A\">Singapore. A gallery-studio at home. Visits by appointment. Video walkthroughs for collectors abroad.</div>\n</sc-if>\n</div>\n\n<div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px; border-top: 1px solid #D8D8D0; padding-top: 24px; font-size: 15px\">\n<div><span style=\"color: #5A5A5A\">Next:</span> <span style=\"font-weight: 600\">Solo exhibition, Singapore, [year]</span></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 20px\"><a href=\"mailto:studio@baaskaraa.com\" style=\"color: #8A6D12; font-weight: 600\">studio@baaskaraa.com</a><a href=\"#archive\" style=\"color: #8A6D12; font-weight: 600\">Download CV →</a></div>\n</div>\n</div>\n</section>\n\n<!-- NEXT · already drawn, not yet built -->\n<section id=\"next\" style=\"background: #1A1A1D; color: #F5F5F0; padding: 120px 24px\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 36px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Next</div>\n<sc-if value=\"{{showNextGate}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-direction: column; gap: 16px; max-width: 520px\">\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(28px, 4vw, 40px)\">Already drawn. Not yet built.</h2>\n<p style=\"margin: 0; font-size: 15px; line-height: 1.7; color: #CFCFC8\">What's planned next is shared one to one, with people who want to help bring it into the world. If you have the word, enter it below.</p>\n<form onSubmit=\"{{unlockNext}}\" style=\"display: flex; flex-wrap: wrap; gap: 8px\"><label for=\"nextpass\" style=\"position: absolute; left: -9999px\">Word</label><input id=\"nextpass\" type=\"password\" placeholder=\"the word\" style=\"flex: 1 1 160px; min-height: 46px; padding: 0 14px; border: 1px solid #4A4A4A; background: #0B0B0D; color: #F5F5F0; font-family: inherit; font-size: 15px\"><button type=\"submit\" class=\"btn-gold\" style=\"min-height: 46px\">ENTER</button></form>\n<sc-if value=\"{{nextGateErr}}\" hint-placeholder-val=\"{{ false }}\"><div style=\"font-size: 13px; color: #D88\">That's not it. Ask for the word directly.</div></sc-if>\n<div style=\"font-size: 13px; color: #A8A8A0\">Or simply <a href=\"mailto:studio@baaskaraa.com?subject=Next\" style=\"color: #D4AF37\">start a conversation</a>.</div>\n</div>\n</sc-if>\n<sc-if value=\"{{showNext}}\" hint-placeholder-val=\"{{ false }}\">\n<div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 40px\">\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4vw, 48px)\">Already drawn. Not yet built.</h2>\n<div style=\"display: flex; flex-direction: column; gap: 16px; max-width: 520px\">\n<p style=\"margin: 0; font-size: 15px; line-height: 1.7; color: #CFCFC8\">Each work begins as a verse, a poem or a sketch, and is planned in full. The plans are shared one to one, with people who want to help bring them into the world.</p>\n<div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px\"><a class=\"btn-gold\" href=\"mailto:studio@baaskaraa.com?subject=Next\">START A CONVERSATION</a><span style=\"font-size: 13px; color: #A8A8A0\">Or introduce someone who should see these.</span></div>\n</div>\n</div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 24px\">\n<div style=\"flex: 1 1 320px; display: flex; flex-direction: column; background: #24242A; border: 1px solid #34333A\">\n<div style=\"aspect-ratio: 4 / 5; background: #0E0E10; display: flex; align-items: center; justify-content: center; padding: 20px; text-align: center; font-size: 13px; letter-spacing: 1px; color: #6A6A64\">Image pending</div>\n<div style=\"padding: 22px; display: flex; flex-direction: column; gap: 8px; flex: 1\">\n<div style=\"font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">No. 01 · drawn 2020</div>\n<div style=\"font-size: 24px; font-weight: 600\">Vinayagar Agaval</div>\n<div style=\"font-size: 15px; color: #D4AF37\">விநாயகர் அகவல் · after Avvaiyar</div>\n<p style=\"margin: 4px 0 0; font-size: 15px; line-height: 1.7; color: #CFCFC8\">A Tamil verse about the inward path, to be made in ten forms: painting, a two-metre sculpture, an immersive space.</p>\n<div style=\"margin-top: auto; padding-top: 14px\"><span style=\"font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #A8A8A0\">Drawing complete</span></div>\n</div></div>\n<div style=\"flex: 1 1 320px; display: flex; flex-direction: column; background: #24242A; border: 1px solid #34333A\">\n<div style=\"aspect-ratio: 4 / 5; background: #0E0E10; display: flex; align-items: center; justify-content: center; overflow: hidden\"><img src=\"/_blob/e2279d01771cef4e7aa49d6d1d9ae8ea\" alt=\"Sinegam Theerndha Kaadhal\" style=\"max-width: 100%; max-height: 100%; object-fit: contain; display: block\"></div>\n<div style=\"padding: 22px; display: flex; flex-direction: column; gap: 8px; flex: 1\">\n<div style=\"font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">No. 02 · begun 2014</div>\n<div style=\"font-size: 24px; font-weight: 600\">Sinegam Theerndha Kaadhal</div>\n<div style=\"font-size: 15px; color: #D4AF37\">சினேகம் தீர்ந்த காதல் · after Suguna Baskar</div>\n<p style=\"margin: 4px 0 0; font-size: 15px; line-height: 1.7; color: #CFCFC8\">Her prize-winning poem, his sculpture: a figure on a phone, touching only its own reflection.</p>\n<div style=\"margin-top: auto; padding-top: 14px\"><span style=\"font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #A8A8A0\">Render and painting complete</span></div>\n</div></div>\n<div style=\"flex: 1 1 320px; display: flex; flex-direction: column; background: #24242A; border: 1px solid #34333A\">\n<div style=\"aspect-ratio: 4 / 5; overflow: hidden\"><img src=\"/_blob/5a0b499c1d9551cfff90d76cb3f476ed\" alt=\"baaskaraa painting beneath a great banyan beside the village temple, 2023\" style=\"width: 100%; height: 100%; object-fit: cover; object-position: 38% center; display: block\"></div>\n<div style=\"padding: 22px; display: flex; flex-direction: column; gap: 8px; flex: 1\">\n<div style=\"font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">No. 03 · first painted 1996</div>\n<div style=\"font-size: 24px; font-weight: 600\">Banyan: After Thirty Years</div>\n<div style=\"font-size: 15px; color: #D4AF37\">ஆலம் · the tree that keeps returning</div>\n<p style=\"margin: 4px 0 0; font-size: 15px; line-height: 1.7; color: #CFCFC8\">Painted at Adyar in 1996. Painted again in his own village in 2023. The return has begun.</p>\n<div style=\"margin-top: auto; padding-top: 14px\"><span style=\"font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #A8A8A0\">Village recce, 2023 · proposal in progress</span></div>\n</div></div>\n</div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; border-top: 1px solid #34333A; padding-top: 24px\"><a class=\"btn-line\" href=\"mailto:studio@baaskaraa.com?subject=Next\">START A CONVERSATION</a><span style=\"font-size: 13px; color: #A8A8A0\">Every collaboration begins with a hello.</span></div>\n</sc-if>\n</div>\n</section>\n\n<!-- LIVE · the digital studio -->\n<section id=\"live\" style=\"background: #0B0B0D; color: #F5F5F0; padding: 120px 24px\">\n<div style=\"max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 72px\">\n\n<div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px 32px\">\n<div style=\"display: flex; flex-direction: column; gap: 12px; max-width: 720px\">\n<div class=\"lbl\" style=\"color: #D4AF37\">Live</div>\n<h2 style=\"margin: 0; font-weight: 600; font-size: clamp(32px, 4.4vw, 56px); line-height: 1.1\">The studio is open.<br><span style=\"color: #D4AF37\">Follow the line as it happens.</span></h2>\n<p style=\"margin: 0; font-size: 17px; line-height: 1.8; color: #CFCFC8\">One artist, every screen. Painting, sculpture, poetry and digital form, made in the open: daily lines, weekly live studio, monthly dialogues. Nothing staged. Watch, ask, draw along.</p>\n<div style=\"display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 16px; margin-top: 6px\"><span style=\"font-size: clamp(26px, 3vw, 36px); font-weight: 300; color: #D4AF37; letter-spacing: 1px\">#bWithMe</span><span style=\"font-size: 14px; color: #A8A8A0\">The one tag for everything. Every series, every share, every line you draw along.</span></div>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(3, auto); gap: 8px 28px; text-align: left\">\n<div><div style=\"font-size: 28px; font-weight: 700; color: #D4AF37\">Daily</div><div style=\"font-size: 11px; letter-spacing: 2px; color: #8A8A84; text-transform: uppercase\">One line a day</div></div>\n<div><div style=\"font-size: 28px; font-weight: 700; color: #D4AF37\">Weekly</div><div style=\"font-size: 11px; letter-spacing: 2px; color: #8A8A84; text-transform: uppercase\">Studio live</div></div>\n<div><div style=\"font-size: 28px; font-weight: 700; color: #D4AF37\">Monthly</div><div style=\"font-size: 11px; letter-spacing: 2px; color: #8A8A84; text-transform: uppercase\">Agam talks</div></div>\n</div>\n</div>\n\n<!-- 1 · Live player + schedule -->\n<div style=\"display: flex; flex-wrap: wrap; gap: 32px; align-items: stretch\">\n<div style=\"flex: 1 1 560px; position: relative; aspect-ratio: 16 / 9; background: #000; overflow: hidden; border: 1px solid #2E2E33\">\n<img src=\"/_blob/12b1ca9f3e0c52d65fe6332cf0d2ee85\" alt=\"\" style=\"position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center; opacity: 0.55\">\n<div style=\"position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,0.2), rgba(0,0,0,0.75))\"></div>\n<div style=\"position: absolute; top: 16px; left: 16px; display: inline-flex; align-items: center; gap: 8px; background: rgba(0,0,0,0.6); border: 1px solid #4A4A4A; border-radius: 999px; padding: 6px 14px; font-size: 11px; letter-spacing: 2px\"><span style=\"width: 8px; height: 8px; border-radius: 50%; background: {{liveDot}}; display: inline-block\"></span>{{liveBadge}}</div>\n<div style=\"position: absolute; left: 0; right: 0; bottom: 0; padding: 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px\">\n<div style=\"display: flex; flex-direction: column; gap: 6px\"><div style=\"font-size: 12px; letter-spacing: 3px; color: #D4AF37; text-transform: uppercase\">Saturday Studio · Live</div><div style=\"font-size: clamp(22px, 2.6vw, 30px); font-weight: 600\">Painting in the open, 8 pm Singapore</div><div style=\"font-size: 14px; color: #CFCFC8\">{{liveCount}}</div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px\"><a class=\"btn-gold\" href=\"{{icsHref}}\" download=\"baaskaraa-saturday-studio.ics\">ADD TO CALENDAR</a><a class=\"btn-line\" href=\"https://www.youtube.com/@baaskaraa?sub_confirmation=1\" target=\"_blank\" rel=\"noopener\">WATCH ON YOUTUBE</a></div>\n</div>\n</div>\n<div style=\"flex: 1 1 320px; display: flex; flex-direction: column; gap: 0; border-top: 1px solid #2E2E33\">\n<div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #8A8A84; padding: 14px 0\">The week in the studio</div>\n<sc-for list=\"{{week}}\" as=\"w\" hint-placeholder-count=\"5\">\n<div style=\"display: grid; grid-template-columns: 56px 1fr; gap: 14px; padding: 14px 0; border-top: 1px solid #1F1F23\"><div style=\"font-size: 13px; font-weight: 700; color: #D4AF37; letter-spacing: 1px\">{{w.day}}</div><div style=\"display: flex; flex-direction: column; gap: 3px\"><div style=\"font-size: 15px; font-weight: 600\">{{w.what}}</div><div style=\"font-size: 12px; color: #8A8A84\">{{w.where}}</div></div></div>\n</sc-for>\n</div>\n</div>\n\n<!-- 2 · Everywhere -->\n<div style=\"display: flex; flex-direction: column; gap: 20px\">\n<div style=\"display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px\"><div style=\"display: flex; flex-direction: column; gap: 8px\"><div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">Everywhere</div><div style=\"font-size: clamp(24px, 2.8vw, 34px); font-weight: 600\">One artist. Every screen.</div></div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 14px; font-size: 13px; letter-spacing: 1px\"><a href=\"https://wa.me/?text=Meet%20the%20artist%20baaskaraa%3A%20https%3A%2F%2Fbaaskaraa.com\" target=\"_blank\" rel=\"noopener\">SHARE ON WHATSAPP</a><button type=\"button\" onClick=\"{{copyLink}}\" style=\"background: none; border: 0; padding: 0; color: #D4AF37; font: inherit; letter-spacing: 1px; cursor: pointer\">{{copyLabel}}</button></div></div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 8px\"><a href=\"https://www.instagram.com/baaskaraa.studio/\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"></rect><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><circle cx=\"17.5\" cy=\"6.5\" r=\"0.8\" fill=\"currentColor\" stroke=\"none\"></circle></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">Instagram</span><span style=\"font-size: 12px; color: #8A8A84\">@baaskaraa.studio</span></span></a><a href=\"https://www.youtube.com/@baaskaraa?sub_confirmation=1\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"5.5\" width=\"19\" height=\"13\" rx=\"4\"></rect><path d=\"M10 9.2v5.6l4.8-2.8z\" fill=\"currentColor\" stroke=\"none\"></path></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">YouTube</span><span style=\"font-size: 12px; color: #8A8A84\">@baaskaraa</span></span></a><a href=\"https://www.tiktok.com/@baaskaraa.studio\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5\"></path><path d=\"M14 3.5c.6 2.6 2.4 4.2 5 4.5\"></path></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">TikTok</span><span style=\"font-size: 12px; color: #8A8A84\">@baaskaraa.studio</span></span></a><a href=\"https://www.facebook.com/baaskaraa.studio\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.5 8H16V5h-2a4 4 0 0 0-4 4v2H8v3h2v7h3v-7h2.2l.6-3H13V9.2c0-.7.4-1.2 1.5-1.2z\"></path></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">Facebook</span><span style=\"font-size: 12px; color: #8A8A84\">/baaskaraa.studio</span></span></a><a href=\"https://www.threads.net/@baaskaraa.studio\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16.8 11.2c-.4-3-2.3-4.4-4.8-4.4-3 0-5 2.2-5 5.3 0 3.2 2 5.3 5.1 5.3 2.3 0 4-1.2 4.6-3\"></path><circle cx=\"12.3\" cy=\"12.2\" r=\"2.4\"></circle></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">Threads</span><span style=\"font-size: 12px; color: #8A8A84\">@baaskaraa.studio</span></span></a><a href=\"https://www.linkedin.com/company/baaskaraa\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"></rect><path d=\"M8 10.5V17M8 7.3v.01M12 17v-3.8a2 2 0 0 1 4 0V17M12 10.5V17\"></path></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">LinkedIn</span><span style=\"font-size: 12px; color: #8A8A84\">linkedin.com/company/baaskaraa</span></span></a><a href=\"https://whatsapp.com/channel/0029Vb9SGON47XeA1YSWOy3j\" target=\"_blank\" rel=\"noopener\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20l1.2-3.7A8 8 0 1 1 8 19z\"></path><path d=\"M9.3 9.2c.3 1.9 1.6 3.4 3.6 4.2l1-.9 1.5.8\"></path></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">WhatsApp</span><span style=\"font-size: 12px; color: #8A8A84\">Studio channel</span></span></a><a href=\"mailto:studio@baaskaraa.com\" style=\"display: flex; align-items: center; gap: 12px; padding: 14px 16px; border: 1px solid #2E2E33; color: #F5F5F0; text-decoration: none; background: #141416\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><path d=\"M3.5 6.5 12 13l8.5-6.5\"></path></svg><span style=\"display: flex; flex-direction: column; gap: 2px; text-align: left\"><span style=\"font-size: 14px; font-weight: 600\">Email</span><span style=\"font-size: 12px; color: #8A8A84\">studio@baaskaraa.com</span></span></a></div>\n</div>\n\n<!-- 3 · One Unbroken Line -->\n<div style=\"display: flex; flex-wrap: wrap; gap: 40px; align-items: center; background: #141416; border: 1px solid #2E2E33; padding: clamp(24px, 4vw, 48px)\">\n<div style=\"flex: 1 1 320px; display: flex; flex-direction: column; gap: 14px\">\n<div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">#OneUnbrokenLine</div>\n<div style=\"font-size: clamp(26px, 3vw, 38px); font-weight: 600; line-height: 1.15\">Draw one line.<br>Don't lift.</div>\n<p style=\"margin: 0; font-size: 16px; line-height: 1.8; color: #CFCFC8\">Every work by baaskaraa begins as one continuous line. Try it: one stroke, no lifting, no undo. Save it, share it with #OneUnbrokenLine.</p>\n<div style=\"font-size: 14px; color: #D4AF37; min-height: 22px\">{{lineMsg}}</div>\n<div style=\"display: flex; flex-wrap: wrap; gap: 10px\">\n<button type=\"button\" class=\"btn-gold\" onClick=\"{{saveLine}}\">SAVE MY LINE</button>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{shareLine}}\">SHARE</button>\n<button type=\"button\" class=\"btn-line\" onClick=\"{{clearLine}}\" style=\"border-color: #4A4A4A; color: #CFCFC8\">START AGAIN</button>\n</div>\n</div>\n<div style=\"flex: 1 1 420px; max-width: 560px; width: 100%; margin: 0 auto\">\n<canvas id=\"oul-canvas\" aria-label=\"Drawing area: draw one continuous line\" style=\"width: 100%; aspect-ratio: 4 / 3; display: block; background: #F4F1E8; touch-action: none; cursor: crosshair\"></canvas>\n</div>\n</div>\n\n<!-- 4 · Join -->\n<div style=\"display: flex; flex-direction: column; gap: 24px\">\n<div style=\"display: flex; flex-direction: column; gap: 8px\"><div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">Come closer</div><div style=\"font-size: clamp(24px, 2.8vw, 34px); font-weight: 600\">Three circles around the studio.</div></div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px\">\n<div style=\"border: 1px solid #2E2E33; background: #141416; padding: 28px; display: flex; flex-direction: column; gap: 12px\"><div style=\"font-size: 11px; letter-spacing: 3px; color: #8A8A84; text-transform: uppercase\">Open to all</div><div style=\"font-size: 22px; font-weight: 600\">Follower</div><div style=\"font-size: 14px; line-height: 1.7; color: #A8A8A0\">Daily lines, weekly live studio. Free, on every platform.</div><a class=\"btn-line\" href=\"https://www.instagram.com/baaskaraa.studio/\" target=\"_blank\" rel=\"noopener\" style=\"margin-top: auto; align-self: flex-start\">FOLLOW</a></div>\n<div style=\"border: 1px solid #D4AF37; background: #141416; padding: 28px; display: flex; flex-direction: column; gap: 12px\"><div style=\"font-size: 11px; letter-spacing: 3px; color: #D4AF37; text-transform: uppercase\">Inner circle</div><div style=\"font-size: 22px; font-weight: 600\">Studio Circle</div><div style=\"font-size: 14px; line-height: 1.7; color: #A8A8A0\">The Studio Letter each month, the WhatsApp studio channel, first sight of new work and live sessions before they go public.</div>\n<form onSubmit=\"{{join}}\" style=\"margin-top: auto; display: flex; flex-wrap: wrap; gap: 8px\"><label for=\"email\" style=\"position: absolute; left: -9999px\">Your email</label><input id=\"email\" type=\"email\" placeholder=\"your@email.com\" style=\"flex: 1 1 160px; min-height: 46px; padding: 0 14px; border: 1px solid #4A4A4A; background: #0B0B0D; color: #F5F5F0; font-family: inherit; font-size: 15px\"><button type=\"submit\" class=\"btn-gold\" style=\"min-height: 46px\">{{joinLabel}}</button></form></div>\n<div style=\"border: 1px solid #2E2E33; background: #141416; padding: 28px; display: flex; flex-direction: column; gap: 12px\"><div style=\"font-size: 11px; letter-spacing: 3px; color: #8A8A84; text-transform: uppercase\">By invitation</div><div style=\"font-size: 22px; font-weight: 600\">Founding Patron</div><div style=\"font-size: 14px; line-height: 1.7; color: #A8A8A0\">A small circle who collect the work as it is made, visit the studio and see the next works in private.</div><a class=\"btn-line\" href=\"#engage\" style=\"margin-top: auto; align-self: flex-start\">ENQUIRE</a></div>\n</div>\n</div>\n\n<!-- 5 · The digital realm -->\n<div style=\"display: flex; flex-direction: column; gap: 24px; border-top: 1px solid #2E2E33; padding-top: 48px\">\n<div style=\"display: flex; flex-direction: column; gap: 8px; max-width: 720px\"><div style=\"font-size: 12px; letter-spacing: 3px; text-transform: uppercase; color: #D4AF37; font-weight: 600\">The digital realm · in development</div><div style=\"font-size: clamp(24px, 2.8vw, 34px); font-weight: 600\">Beyond the screen.</div><div style=\"font-size: 15px; line-height: 1.7; color: #A8A8A0\">The studio is built to grow: from posts to presence, from images to places you can stand inside.</div></div>\n<div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 16px\">\n<sc-for list=\"{{realm}}\" as=\"r\" hint-placeholder-count=\"4\">\n<div style=\"border-top: 2px solid #D4AF37; padding-top: 16px; display: flex; flex-direction: column; gap: 8px\"><div style=\"font-size: 11px; letter-spacing: 2px; color: #8A8A84; text-transform: uppercase\">{{r.tag}}</div><div style=\"font-size: 19px; font-weight: 600\">{{r.name}}</div><div style=\"font-size: 14px; line-height: 1.6; color: #A8A8A0\">{{r.line}}</div></div>\n</sc-for>\n</div>\n</div>\n\n</div>\n</section>\n\n<!-- FOOTER -->\n<footer class=\"ft\" style=\"background: #141416; padding: 88px 24px 32px; color: #CFCFC8; border-top: 1px solid #2D2D2D\">\n<div style=\"max-width: 1120px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center\">\n<a href=\"#top\" aria-label=\"baaskaraa, back to top\" style=\"display: flex; flex-direction: column; align-items: center; gap: 16px; text-decoration: none\"><img src=\"/_blob/4a0dda6146ce98637ade1920a1b6dc8e\" alt=\"\" style=\"height: 64px; width: auto; display: block\"><span style=\"font-weight: 300; font-size: 28px; letter-spacing: 8px; padding-left: 8px; color: #D4AF37\">baaskaraa</span></a>\n<p style=\"margin: 0; font-weight: 200; font-size: 18px; letter-spacing: 0.5px; color: #F5F5F0\">Understanding is all. Expression is art.</p>\n<p style=\"margin: 0; font-size: 11px; letter-spacing: 4px; text-transform: uppercase; color: #8A8A84\">Painter · Sculptor · Poet · Digital artist</p>\n</div>\n<div style=\"max-width: 1120px; margin: 64px auto 0; padding-top: 48px; border-top: 1px solid #2D2D2D; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 48px 40px\">\n<div style=\"display: flex; flex-direction: column; gap: 14px\">\n<div class=\"ft-h\">The studio</div>\n<a href=\"mailto:studio@baaskaraa.com\" style=\"font-size: 16px; color: #F5F5F0\">studio@baaskaraa.com</a>\n<span style=\"font-size: 14px\">Singapore · India</span>\n<a href=\"#engage\" style=\"font-size: 14px\">Visits by appointment</a>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 14px\">\n<div class=\"ft-h\">Explore</div>\n<div style=\"display: grid; grid-template-columns: 1fr 1fr; gap: 12px 24px; font-size: 14px\">\n<a href=\"#journal\">Now</a><a href=\"#archive\">Archive</a>\n<a href=\"#artist\">The Artist</a><a href=\"#engage\">Engage</a>\n<a href=\"#works\">Artworks</a><a href=\"#live\"><span style=\"color: #E5484D\">●</span> Live</a>\n<a href=\"#statement\">Awaken</a><a href=\"#top\" data-bk-home=\"\">Home</a>\n</div>\n</div>\n<div style=\"display: flex; flex-direction: column; gap: 14px\">\n<div class=\"ft-h\">The studio letter</div>\n<p style=\"margin: 0; font-size: 14px; line-height: 1.7\">Once a month, from the studio. First sight of new work and live sessions before they go public.</p>\n<a class=\"btn-line\" href=\"#live\" style=\"align-self: flex-start; min-height: 46px; font-size: 12px\">JOIN THE STUDIO CIRCLE</a>\n</div>\n</div>\n<nav aria-label=\"baaskaraa elsewhere\" style=\"max-width: 1120px; margin: 56px auto 0; padding: 28px 0; border-top: 1px solid #2D2D2D; border-bottom: 1px solid #2D2D2D; display: flex; flex-wrap: wrap; justify-content: center; gap: 4px 32px\">\n<a class=\"ft-soc\" href=\"https://www.instagram.com/baaskaraa.studio/\" target=\"_blank\" rel=\"noopener\">Instagram</a>\n<a class=\"ft-soc\" href=\"https://www.youtube.com/@baaskaraa?sub_confirmation=1\" target=\"_blank\" rel=\"noopener\">YouTube</a>\n<a class=\"ft-soc\" href=\"https://www.facebook.com/baaskaraa.studio\" target=\"_blank\" rel=\"noopener\">Facebook</a>\n<a class=\"ft-soc\" href=\"https://www.tiktok.com/@baaskaraa.studio\" target=\"_blank\" rel=\"noopener\">TikTok</a>\n<a class=\"ft-soc\" href=\"https://www.threads.net/@baaskaraa.studio\" target=\"_blank\" rel=\"noopener\">Threads</a>\n<a class=\"ft-soc\" href=\"https://www.linkedin.com/company/baaskaraa\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>\n<a class=\"ft-soc\" href=\"https://whatsapp.com/channel/0029Vb9SGON47XeA1YSWOy3j\" target=\"_blank\" rel=\"noopener\">WhatsApp</a>\n</nav>\n<div style=\"max-width: 1120px; margin: 24px auto 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 24px; font-size: 12px; color: #8A8A84\">\n<span>© 2026 Kasinathan Baskar. All rights reserved.</span>\n<span style=\"letter-spacing: 3px; color: #D4AF37\">b with me · #bWithMe</span>\n<a href=\"#top\" style=\"color: #8A8A84; letter-spacing: 2px; text-transform: uppercase\">Back to top ↑</a>\n</div>\n</footer>\n\n</div>\n";
  var CSS = "\n:host{display:block;margin:0;background:#1A1A1D;font-family:'Montserrat',system-ui,sans-serif;-webkit-font-smoothing:antialiased}\n\na{color:#D4AF37}a:hover{color:#F0D27A}\n.ph{display:flex;align-items:center;justify-content:center;text-align:center;background:#2D2D2D;color:#B8B8B0;font-size:12px;letter-spacing:2px;text-transform:uppercase;padding:16px;box-sizing:border-box}\n.btn-gold{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 28px;background:#D4AF37;color:#1A1A1D;font-weight:600;font-size:13px;letter-spacing:2px;text-decoration:none;box-sizing:border-box;border:0;cursor:pointer;font-family:inherit}\n.btn-gold:hover{background:#E2C05A;color:#1A1A1D}\n.btn-line{display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 28px;border:1px solid #D4AF37;color:#D4AF37;font-weight:600;font-size:13px;letter-spacing:2px;text-decoration:none;box-sizing:border-box;background:transparent;cursor:pointer;font-family:inherit}\n.btn-line:hover{background:rgba(212,175,55,.12);color:#F0D27A}\n.ft a{color:#CFCFC8;text-decoration:none;transition:color .2s}.ft a:hover{color:#F0D27A}.ft a.btn-line{color:#D4AF37}.ft-h{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#D4AF37;font-weight:600}.ft-soc{display:inline-flex;align-items:center;min-height:44px;font-size:12px;letter-spacing:3px;text-transform:uppercase}\n.navlink{text-decoration:none;font-size:12px;letter-spacing:2px;text-transform:uppercase;padding:10px 0}\n.navlink:hover{color:#F0D27A !important}\n.chip{min-height:44px;padding:0 18px;font-family:inherit;font-size:12px;letter-spacing:2px;text-transform:uppercase;cursor:pointer;border:1px solid #4A4A4A;background:transparent;color:#CFCFC8}\n.work{display:flex;flex-direction:column;gap:12px;text-align:left;background:transparent;border:0;padding:0;cursor:pointer;font-family:inherit;color:inherit}\n.work img{transition:opacity .2s}\n.work:hover img{opacity:.85}\n.lbl{font-size:12px;letter-spacing:4px;text-transform:uppercase}\n.menubtn{display:none;min-height:44px;padding:0 14px;background:transparent;border:1px solid #4A4A4A;color:#F5F5F0;font-family:inherit;font-size:12px;letter-spacing:3px;cursor:pointer}\n@media (max-width:760px){.navlinks{display:none !important}.navlinks.open{display:flex !important;flex-direction:column;align-items:flex-start;flex-basis:100%;gap:0 !important;padding:6px 0 10px}.navlinks.open .navlink{font-size:14px;padding:12px 0}.menubtn{display:inline-flex;align-items:center;margin-left:auto}.navsoc{display:none !important}.navname{font-size:18px !important;letter-spacing:3px !important}.navlogo{height:26px !important}.navbar{padding:8px 16px !important}.navlinks.open .livepill{margin:10px 0 6px;align-self:flex-start !important}}\n.aw-split{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}\n.aw-col{display:flex;flex-direction:column;gap:12px;min-width:0}\n.aw-panel{position:relative;aspect-ratio:9/16;overflow:hidden;background:#141416}\n.aw-panel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 1.4s ease,transform 6s ease}\n.aw-txt{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:16px;padding:40px 32px 120px;box-sizing:border-box;transition:opacity 1.2s ease}\n.aw-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-60%);width:76px;height:76px;border-radius:50%;border:1px solid rgba(245,245,240,.7);background:rgba(20,20,22,.45);color:#F5F5F0;font-size:24px;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(4px);padding:0 0 0 5px;box-sizing:border-box;font-family:inherit}\n.aw-mini{width:40px;height:40px;border-radius:50%;border:1px solid rgba(245,245,240,.45);background:rgba(20,20,22,.5);color:#F5F5F0;font-size:12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;font-family:inherit;flex:0 0 40px}\n@media (max-width:760px){.aw-split{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:10px;margin:0 -16px;padding:0 16px 4px;scrollbar-width:none}.aw-split::-webkit-scrollbar{display:none}.aw-col{flex:0 0 84%;scroll-snap-align:center}.aw-wrap{padding:80px 16px !important}}\n.eg-4{grid-template-columns:repeat(4,minmax(0,1fr))}\n@media (max-width:1000px) and (min-width:761px){.eg-4{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.ar-top{display:grid;grid-template-columns:1.05fr 1fr;gap:28px 56px;align-items:start}\n@media (max-width:860px){.ar-top{grid-template-columns:1fr}}\n.bmark{position:relative;width:min(560px,94vw);aspect-ratio:962/600;background:none;border:0;padding:0;cursor:pointer;display:block}\n.bm-l{position:absolute;font-size:11px;letter-spacing:4px;color:#D4AF37;text-align:left;line-height:1.7;pointer-events:none}\n.bm-l em{font-style:normal;letter-spacing:1px;color:#A8A8A0;font-size:12px}\n.bm-puram{left:0;top:16%}\n.bm-agam{right:0;top:60%;text-align:right}\n@media (max-width:480px){.bm-l{font-size:9px;letter-spacing:3px}.bm-l em{font-size:10px}}\n.hero-mark{width:auto;height:clamp(64px,11vh,120px);margin-bottom:6px;overflow:visible;filter:drop-shadow(0 2px 12px rgba(0,0,0,.45))}\n.hero-mw{position:relative;display:inline-block;text-decoration:none;line-height:0;margin-bottom:6px}\n.hm-l{position:absolute;font-size:10px;letter-spacing:4px;color:#F0D27A;line-height:1;white-space:nowrap;text-shadow:0 1px 8px rgba(0,0,0,.8);transition:opacity .9s ease;pointer-events:none}\n.hm-agam{left:calc(100% + 14px);top:62%}\n.hm-puram{right:calc(100% + 10px);top:4%}\n.nm-draw{stroke-dasharray:1;stroke-dashoffset:0}\n.nm-draw.go{animation:nmdraw 1.8s cubic-bezier(.55,0,.35,1)}\n@keyframes nmdraw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}\na:hover .nm-draw,a:focus-visible .nm-draw,a:active .nm-draw{animation:nmdraw 1.8s cubic-bezier(.55,0,.35,1)}\n@media (prefers-reduced-motion: reduce){a:hover .nm-draw{animation:none}}\n\n/* two-layer menu (28 Oct 2026) */\n.subnav{max-width:1280px;margin:0 auto;padding:0 24px;display:flex;justify-content:center;gap:0 28px;overflow-x:auto;scrollbar-width:none;border-top:1px solid #2D2D2D}\n.subnav::-webkit-scrollbar{display:none}\n.sublink{flex:none;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;text-decoration:none;padding:11px 0 10px;border-bottom:1px solid transparent;white-space:nowrap;color:#A8A8A0}\n.sublink:hover{color:#F0D27A}\n.sublink[aria-current=true]{color:#D4AF37;border-bottom-color:#D4AF37}\n@media (max-width:760px){.subnav{justify-content:flex-start;padding:0 16px;gap:0 20px}.sublink{letter-spacing:2px}}\n/* The Artist: story in chapters */\n.ch-wrap{display:flex;flex-direction:column;border-top:1px solid #D8D8D0}\n.ch-index{display:flex;flex-wrap:wrap;gap:6px 26px;padding:22px 0;border-bottom:1px solid #D8D8D0}\n.ch-index a{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#5A5A5A;text-decoration:none;padding:6px 0}\n.ch-index a:hover{color:#8A6D12}\n.ch{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:56px;padding:64px 0;border-bottom:1px solid #D8D8D0;align-items:start}\n.ch-fig{margin:0;display:flex;flex-direction:column;gap:8px;position:sticky;top:120px}\n.ch-fig a{display:block;background:#E9E7DF}\n.ch-fig img{width:100%;display:block;transition:opacity .2s}\n.ch-fig a:hover img{opacity:.92}\n.ch-fig figcaption{font-size:12px;line-height:1.55;color:#6B6B6B}\n.ch-txt{display:flex;flex-direction:column;gap:14px;max-width:660px}\n.ch-txt h3{margin:4px 0 6px;font-weight:600;font-size:clamp(24px,2.8vw,34px);line-height:1.25;color:#1A1A1D}\n.ch-txt p{margin:0;font-size:17px;line-height:1.8;color:#3A3A3A}\n.ch-rec{align-self:flex-start;margin-top:8px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#8A6D12;text-decoration:none;border-bottom:1px solid #D4AF37;padding-bottom:3px}\n@media (max-width:860px){.ch{grid-template-columns:1fr;gap:22px;padding:44px 0}.ch-fig{position:static}}\n/* Recognition, linked to the record */\n.rc-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:28px 40px}\n.rc-r{font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#8A6D12;padding-top:14px;border-top:2px solid #D4AF37;margin-bottom:12px}\n.rc-g ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}\n.rc-g a{color:#1A1A1D;text-decoration:none;font-size:16px;line-height:1.5;font-weight:500;background:linear-gradient(#D4AF37,#D4AF37) no-repeat 0 100%/0 1px;transition:background-size .25s}\n.rc-g a:hover,.rc-g a:focus-visible{background-size:100% 1px}\n.rc-g a::after{content:\"\\00a0\\2192\";color:#8A6D12}\n/* catalogue numbers on Artworks */\n.wno{font-size:11px;letter-spacing:1.5px;color:#D4AF37;font-variant-numeric:tabular-nums;min-height:15px;opacity:0;transition:opacity .2s}\n.wno:empty{display:none}\n@media (hover:hover){.work:hover .wno,.work:focus-visible .wno{opacity:1}}\n.wno-v{font-size:12px;letter-spacing:2px;color:#D4AF37;text-decoration:none;border:1px solid #4A4232;padding:10px 14px;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center}\n.wno-v:hover{background:#D4AF37;color:#1A1A1D}\n/* NOW / RESONANCE Chapter 01 (31 Dec 2026) */\n#journal{--rs-gold:#D4AF37;--rs-text:#F5F5F0;--rs-muted:#CFCFC8;--rs-panel:#18181a;--rs-cream:#F4F0E7;--rs-ink:#191a1c;--rs-line:rgba(255,255,255,.15)}\n#journal *{box-sizing:border-box}\n#journal .rs-feature{display:grid;grid-template-columns:1.52fr 1fr;align-items:stretch;gap:24px}\n#journal .rs-film{display:flex;flex-direction:column;background:var(--rs-panel);border:1px solid var(--rs-line);min-width:0}\n#journal .rs-video-wrap{position:relative;background:#050505;aspect-ratio:16/9;overflow:hidden}\n#journal .rs-play-trigger{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:none;cursor:pointer;display:block}\n#journal .rs-play-trigger img{width:100%;height:100%;object-fit:cover;display:block;transition:opacity .2s}\n#journal .rs-play-trigger:hover img{opacity:.8}\n#journal .rs-play-dim{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;border:1px solid rgba(245,245,240,.6);background:rgba(10,10,12,.35);display:flex;align-items:center;justify-content:center;font-size:20px;color:#F5F5F0;padding:0 0 0 4px;box-sizing:border-box}\n#journal .rs-film-copy,#journal .rs-study-copy{padding:22px 24px;display:flex;flex-direction:column;align-items:flex-start;gap:9px;flex:1}\n#journal .rs-film h3,#journal .rs-study h3{font-size:clamp(25px,2.8vw,36px);font-weight:500;line-height:1.2;letter-spacing:-.025em;margin:0}\n#journal .rs-film-copy p{font-size:15px;color:var(--rs-muted);margin:0}\n#journal .rs-study{display:flex;flex-direction:column;background:var(--rs-cream);color:var(--rs-ink);min-width:0}\n#journal .rs-study-art{background:#dedbd1;display:flex;align-items:center;justify-content:center;padding:0}\n#journal .rs-art-button{position:relative;padding:0;border:0;background:none;width:100%;cursor:pointer}\n#journal .rs-art-button img{width:100%;height:auto;object-fit:contain;display:block}\n#journal .rs-expand{position:absolute;right:10px;bottom:10px;border:1px solid #ffffff80;background:#101012b5;color:white;width:36px;height:36px;display:grid;place-items:center;font-size:22px;line-height:1}\n#journal .rs-study .rs-label,#journal .rs-collection .rs-label{color:#805e16}\n#journal .rs-study-copy p{font-size:14px;color:#3e403c;margin:0}\n#journal .rs-caption{font-size:12px!important;color:#66645c!important}\n#journal .rs-actions{display:flex;flex-wrap:wrap;align-items:center;gap:11px;margin-top:8px}\n#journal .rs-button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;border:1px solid var(--rs-gold);background:transparent;color:var(--rs-gold);padding:10px 16px;font-size:13px;line-height:1.2;font-weight:600;font-family:inherit;cursor:pointer;text-decoration:none}\n#journal .rs-primary{background:var(--rs-gold);color:#161411;border-color:var(--rs-gold)}\n#journal .rs-button:hover{background:#ead071;color:#161411}\n#journal .rs-study .rs-primary{background:#20201d;color:#fff;border-color:#20201d;margin-top:auto}\n#journal .rs-study .rs-primary:hover{background:#423b29}\n#journal .rs-textlink{display:inline-block;background:transparent;border:0;border-bottom:1px solid currentColor;border-radius:0;padding:1px 0;color:var(--rs-gold);font-size:13px;font-weight:500;cursor:pointer;line-height:1.5;text-decoration:none;font-family:inherit}\n#journal .rs-study .rs-textlink,#journal .rs-collection .rs-textlink{color:#4b421f}\n#journal .rs-feedback{font-size:12px;color:#e5c95f;overflow-wrap:anywhere;min-height:1.2em;margin:0}\n#journal .rs-possibilities{margin-top:14px}\n#journal .rs-section-head{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:20px}\n#journal .rs-section-head h3{font-size:clamp(24px,3.3vw,39px);line-height:1.2;letter-spacing:-.03em;font-weight:400;margin:0}\n#journal .rs-section-head p{color:var(--rs-muted);font-size:14px;max-width:300px;margin:0}\n#journal .rs-collection{display:grid;grid-template-columns:1.1fr 1fr .9fr;gap:16px}\n#journal .rs-collection article{background:var(--rs-cream);color:var(--rs-ink);min-width:0;display:flex;flex-direction:column}\n#journal .rs-concept-picture,#journal .rs-detail-picture{position:relative;background:#dcd8ce;aspect-ratio:1.6;overflow:hidden}\n#journal .rs-concept-picture img,#journal .rs-detail-picture img{width:100%;height:100%;object-fit:contain;display:block}\n#journal .rs-concept-picture span,#journal .rs-detail-picture span{position:absolute;left:8px;bottom:8px;font-size:10px;padding:4px 8px;color:white;background:#101012ce}\n#journal .rs-collection-copy{padding:20px;display:flex;flex-direction:column;align-items:flex-start;gap:9px;flex:1}\n#journal .rs-collection h4{font-size:clamp(19px,2vw,26px);line-height:1.22;font-weight:500;margin:0}\n#journal .rs-collection p{font-size:14px;color:#50534d;line-height:1.6;margin:0}\n#journal .rs-collection .rs-textlink{margin-top:auto}\n#journal .rs-future{background:#1a2d25;color:var(--rs-text);padding:28px;gap:12px;justify-content:center;align-items:flex-start}\n#journal .rs-future .rs-label,#journal .rs-future .rs-textlink{color:var(--rs-gold)}\n#journal .rs-future p{color:#d4ddd2}\n@media (max-width:850px){#journal .rs-feature{grid-template-columns:1fr}#journal .rs-collection{grid-template-columns:1fr 1fr}#journal .rs-future{grid-column:1/-1}}\n@media (max-width:520px){#journal .rs-feature{gap:18px}#journal .rs-film-copy,#journal .rs-study-copy{padding:18px}#journal .rs-section-head{display:block}#journal .rs-section-head p{margin-top:8px}#journal .rs-collection{grid-template-columns:1fr}}\n";
  var ASSETS = {"00de530c8f67b2982dfaa07bb08a4414":".jpg","036c7a1032e65d92936861ab67fdf272":".jpg","05203e1ea313aa28892265b8652ee8c7":".jpg","0614963e6fd4c085a20cc51ca1cf73b1":".jpg","06a63ee5e0cbe33dc81d9fbb86fc731e":".jpg","081762b92070100deb1fea62864605e2":".jpg","0a2b51442b9ec16319ebb9103c291f9c":".jpg","0a8c0ebb12e6c6662865597edc6a4ed8":".jpg","0ae24d64b50551c494447131481f7e3c":".jpg","0d929a9cc7dbd6eeea9caec23bf3c8e7":".jpg","111b0a4f4024edf4e0b41980a430f098":".jpg","12b1ca9f3e0c52d65fe6332cf0d2ee85":".jpg","14a61376aa036b8d4400be40e08f0873":".jpg","16939ae76f5d0c692b102e6b1f6b1321":".jpg","17d7f9bad3486730d71d577d079e87fc":".mp4","18f4a9de3902e93b1cc0d318dcf9f310":".jpg","1928f61d4e0fd07e6b0f338f54e7b4f5":".jpg","1d8a6a6838484560bc7fdcfebedce465":".jpg","216c3978f5eab73fe09a932b6d364a70":".jpg","22bb8ce5284ce8ff265900a92fb04e19":".jpg","2a61142416205ac763a5a5b6380a1090":".mp4","2e9d2dc2de2024752177dc5d5147f45c":".jpg","335d0b1723868adb57865a30a8f311fa":".jpg","3413dca48b1ca156b6d93b5763f8225f":".jpg","3556958c05ecf413bae5e86e65b6f7f2":".jpg","3897a7779721fa2f107b70e6a6a7327e":".jpg","391ac8e76e892260a27cf3fbb7715747":".jpg","3a4b81db4da71976f926d5dd0fbc1134":".jpg","3d91c6ce5623c11ae766ba80b6c9773c":".jpg","4047576e44c5ac0c4f010512380e29e8":".jpg","41fc4d1679ed3b759cdac884781d2a42":".jpg","451d2afcb2ca96a963ff5a2e3c401a53":".jpg","48f5ea841735ea814339e2507bb1d045":".jpg","494a06aeeb8f0602132ec9d584e83531":".jpg","4a0886ac8006e76a9aaaaf9d0768cb4f":".jpg","4a0dda6146ce98637ade1920a1b6dc8e":".png","4c21446775197356d15b224d59c4182b":".jpg","4d5dc1f0033f2db00361b329d5e9532f":".webp","525876d74e4a5ebe94dd465bc58a3bc1":".jpg","52e374acb75b89af47709a5fc26ada11":".jpg","533f26fcb5479f2c044ac859332900a4":".jpg","563c3e0a7ae774cc3f929351223b5449":".jpg","5646264453546d552ddd2c5bf18ee30b":".jpg","575b3c9b4faf18e5786f361f241fb045":".jpg","57bf58c1b9e037355ee53084219e22cb":".jpg","5a0b499c1d9551cfff90d76cb3f476ed":".jpg","5c7eb60a8b452d6d8fa31665b442ed1a":".jpg","5d79c93603f694e950d6775af24ed014":".jpg","5f8aeb35e877a0002fd026328619f941":".jpg","60db54a421b0f02437145b0d4671dedd":".jpg","6289d0784e489e15a48ff31cae87e21c":".jpg","6317b3d92eb111e5c8434edc2e319585":".jpg","646da263c9ff42410e1ac4245afa0f53":".jpg","6bf515999adf83f32546114591a3f337":".jpg","6ce33c7156f63624b1fe1368a1fb44b6":".jpg","6d13a932e3eb390d9377662314154219":".jpg","6e375e8021941f235d2ae0d747ad1097":".jpg","72763affba90410c1312676285d3b70b":".jpg","75396a15219fcfb9079bd36d91fe1d27":".jpg","7571ad066ea9cc36dc402b78607c3630":".jpg","75aa4a699493cd0ffdcb81a846d595bb":".jpg","7a71bc2ba5db994de09e71c4681a5116":".jpg","7aba3ad9ec4febf2cfc2302c9cd4c53e":".jpg","8185b280f940e5f11f1b28cef88d337f":".jpg","819580e6194d00d0595dd7b19a79a4ed":".jpg","834b474cda9a6c016a9262dd6fcf69e8":".jpg","83d9fdd77e04b5acec37090a8bb35685":".jpg","8438c0b648449fd0134b2c3c5dda1600":".jpg","8cacd1a0d5dec1faa6c4689f093973a4":".jpg","906548d87f4725d0d9ed37ef28eb5be8":".jpg","971aef6b1be0d46e3c2a58eafad4e328":".jpg","978645978806ba1ca046c0467db138ca":".webp","981db5f1ab9087f98b2e1f39de1559c9":".jpg","98906c51eb7af139fb38b0f9ad7d43a6":".jpg","994f86bb37001b032a4989177fbaad80":".jpg","9d9201aa624824d5f64f9a82ccc5f985":".jpg","9e51cd938c38fbd3a365c6ef805944fc":".jpg","a04bee34f4f8047d336e9017b59a2f19":".jpg","a08e24871dcc2d5a714e2e4142b789f5":".jpg","a0d60bebd44c13abf2b246d5708e0cc2":".jpg","a0f1e9b46df79f76b203d67952d83a45":".jpg","a2521a3bf02456d1e237530569dd05fd":".jpg","a38504445724083f1a6f1e817c331292":".mp4","a530a6dce3dc65e2653c243b02735f93":".jpg","a75605ac6e384582f6f962af4f65e180":".jpg","aa4ccb6edb9097aa2012a1e872d01ccb":".jpg","aa8d3bd5df85008bbc452560d15f3ef4":".jpg","ae95672147c0f5818844b10ae777168f":".jpg","afcbdbcff009be1a3e22d2fe2d380b5f":".jpg","b6615e7a7bd3804962c9fc5f94cad97d":".jpg","b96ecfe52e521411043b2a6fe4f7ca94":".jpg","b9a4d9d772a8cdc96ed4bcd883296bc5":".jpg","bcb3f89f783504372e0d50080da6a20f":".jpg","bd7c13eeb1e132c85233e6387e14c1a7":".jpg","c2a57b06c99d8a8953647926a3c92fe5":".jpg","c457f647337ded2bab77794f73a3a613":".jpg","c68bef09df16ccd67cf7da5c238c55d8":".jpg","c6a19bb06fb979ce44192fd92838cd16":".jpg","cbdf1b2d1f5e1ca2745edafa871c1e6e":".jpg","ce12693f8272f45dae986da341b3fbb1":".jpg","ce627d031c5749f59019d192a9e63325":".jpg","d01cc77666d1f3280807d635a18f08ea":".jpg","d08cec12a0f1f8a7b275cad64371107d":".jpg","d2b1595fad69ee2afc7f318057287f13":".jpg","d33d8e396c4379eee514e056948314c7":".jpg","d7d4f0a8b3b28a0a39da89aa1fa5558f":".jpg","d8b3bc9a8d1470e9fb5b63c8d5fbd80f":".jpg","db0580be12f65b78f2f9906adf1d68bf":".jpg","dc01d3abd53a20ab8826325b0d61e8bb":".jpg","e01192a56bf632ab18f65c1d65889325":".jpg","e0146b97854173937d43fad0e96258fe":".jpg","e2279d01771cef4e7aa49d6d1d9ae8ea":".png","e3d509517cbfbf36e430ecf65ead61ee":".jpg","e7a0a5d1f12ed7459cd858ef4a977481":".jpg","e8ad506928dfc70daffee00724f08441":".jpg","ecf99a8ea52645c196803a9b0da839ba":".jpg","ee6c010b9d9a3241b09bffaa7fbc6b51":".jpg","f25ebe2c6a4b228acd86fedbfe720504":".jpg","f548bd085d991fd34cb6613b5e9c469b":".jpg","f723bb7a2aa3afd8289da14a9cbeede5":".jpg","f7eb850711d99f547fb0ea625f2eec21":".jpg","fa0921605d740a3e6685a319859d89af":".jpg","fbfa54ec33ddc83e52e6663fdd838f40":".jpg","fd5c888c981b43dd843af8e92b84a22c":".jpg","ff200e6d459b6cd7339caae1e2fdcc74":".jpg"};
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbyEQN5bhRxmcPEQ4oCPnczFaZzBJytxSRpDr9AeO9VkT7XWK6szzHL40xdAgETRyyxabQ/exec';
  var FONTS = 'https://fonts.googleapis.com/css2?family=Montserrat:wght@200;300;400;500;600;700&family=Noto+Sans+Tamil:wght@300;500&display=swap';
  /* Address of the full home page. '/preview' during the private preview; set to '/' at public go-live (one change here, no re-pasting in Squarespace). */
  var HOME = '/preview';
  var PAGES = {
    home: null,
    now: ['journal'], 'the-artist': ['artist'], artworks: ['works'],
    awaken: ['statement', 'agam', 'puram'], archive: ['archive'], engage: ['engage'], live: ['live']
  };
  var SECTION_PAGE = { top: 'home', journal: 'now', artist: 'the-artist', works: 'artworks', statement: 'awaken', agam: 'awaken', puram: 'awaken', archive: 'archive', engage: 'engage', live: 'live' };

  var me = document.currentScript;
  var BASE = (me && me.src ? me.src.replace(/site\/bk-(site|app)(\.min)?\.js.*$/, '') : 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/') + 'assets/';
  var CDN_ASSETS = 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/';
  function asset(s) { s = String(s); if (s.indexOf(CDN_ASSETS) >= 0) s = s.split(CDN_ASSETS).join(BASE); return s.replace(/\/_blob\/([0-9a-f]{32})/g, function (m, id) { return BASE + id + (ASSETS[id] || '.jpg'); }); }

  var host, root, mountEl, page, homeUrl, sub = false;
  var BK = window.BK = {
    $: function (id) { return (root && root.getElementById(id)) || document.getElementById(id); },
    seen: function () {
      if (page !== 'home') return true;
      try { if (sessionStorage.getItem('bk-intro')) return true; sessionStorage.setItem('bk-intro', '1'); } catch (e) {}
      return false;
    },
    visible: function (el) { return !!(el && el.getClientRects().length); },
    join: function (e, done) {
      if (e && e.preventDefault) e.preventDefault();
      var f = e && e.target && e.target.closest ? e.target.closest('form') : null;
      var inp = f ? f.querySelector('input[type=email]') : BK.$('email');
      var em = inp ? String(inp.value || '').trim() : '';
      if (!em || (inp.checkValidity && !inp.checkValidity())) { if (inp && inp.reportValidity) inp.reportValidity(); return; }
      var d = new URLSearchParams();
      d.append('name', em.split('@')[0]); d.append('email', em); d.append('message', 'Studio Circle · website'); d.append('lang', 'en'); d.append('page', location.href);
      fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: d }).then(function () { done(); }, function () { done(); });
    },
    /* anonymous tracking: downloads and the optional "I'm a…" tap go to the guest book script (sheet "Downloads"); no names, no emails */
    track: function (kind, item) {
      try {
        var q = new URLSearchParams(location.search), vid = '';
        try { vid = localStorage.getItem('bk-vid') || ''; if (!vid) { vid = Math.random().toString(36).slice(2, 10); localStorage.setItem('bk-vid', vid); } } catch (e) {}
        var d = new URLSearchParams();
        d.append('event', kind); d.append('item', item || ''); d.append('page', location.pathname + location.hash);
        d.append('ref', document.referrer || ''); d.append('source', q.get('utm_source') || ''); d.append('campaign', q.get('utm_campaign') || '');
        d.append('tz', (Intl.DateTimeFormat().resolvedOptions().timeZone) || ''); d.append('lang', navigator.language || '');
        d.append('device', window.innerWidth < 760 ? 'phone' : 'computer'); d.append('visitor', vid);
        if (navigator.sendBeacon) navigator.sendBeacon(ENDPOINT, d); else fetch(ENDPOINT, { method: 'POST', mode: 'no-cors', body: d });
      } catch (e) {}
    }
  };

  /* baaskaraa — navigation companion. In-memory + session-only journey, no tracking. */
function createBKJourney(storage, key, now) {
  key=key||'bk-public-journey-v1';now=now||Date.now;
  var entries=[],pending=null,intent=0,ttl=8*60*60*1000,max=40;
  try { var old=JSON.parse(storage.getItem(key)||'null'); if(old&&now()-old.at<ttl){entries=(Array.isArray(old.entries)?old.entries:[]).slice(-max);pending=old.pending||null;intent=old.intent||0;} } catch(e){}
  function save(){try{storage.setItem(key,JSON.stringify({at:now(),entries:entries,pending:pending,intent:intent}));}catch(e){}}
  function sig(s){return JSON.stringify([s.url,s.x,s.y,s.component,s.archive,s.anchor]);}
  return {
    record:function(s,viewerIntent){if(!s||!s.url)return false; if(!entries.length||sig(entries[entries.length-1])!==sig(s)){entries.push(s);entries=entries.slice(-max);} intent=viewerIntent===false?0:now()+12000;save();return true;},
    canBack:function(){return entries.length>0;},
    peek:function(){return entries[entries.length-1]||null;},
    pop:function(){var s=entries.pop()||null;intent=0;save();return s;},
    consumeIntent:function(){var valid=intent>=now()&&intent>0;intent=0;save();return valid;},
    setPending:function(s){pending=s;save();},
    takePending:function(path){if(!pending)return null;var s=pending;pending=null;save();return s.path===path?s:null;},
    size:function(){return entries.length;}
  };
}

function createBKNavigation(o) {
  var root=o.root,mount=o.mount,doc=document,win=window,storage;
  try{storage=sessionStorage;}catch(e){storage={getItem:function(){return null;},setItem:function(){}};}
  var journey=createBKJourney(storage),busy=false,opened=false,frame=0;
  var path=location.pathname,language=o.language||function(){return document.documentElement.lang||'en';};
  var labels={top:'Home',journal:'Now',artist:'The Artist',works:'Artworks',statement:'Awaken',agam:'Awaken · Agam',puram:'Awaken · Puram',archive:'Archive',engage:'Engage',live:'Live'};
  var ta={Home:'முகப்பு',Now:'இப்போது','The Artist':'கலைஞர்',Artworks:'படைப்புகள்',Statement:'கலைஞரின் அறிக்கை',Awaken:'விழிப்பு',Archive:'ஆவணகம்',Engage:'பங்கேற்க',Live:'நேரலை',Chronology:'காலவரிசை',Catalogue:'பட்டியல்',Projects:'திட்டங்கள்','Documents & Media':'ஆவணங்கள்','Back':'பின்செல்','Navigation':'வழிசெலுத்தல்','Back to where I left':'முந்தைய இடத்திற்குத் திரும்பு','Back to top':'மேலே செல்ல','Close':'மூடு','Your location':'தற்போதைய இடம்','No previous location':'முந்தைய இடம் இல்லை','Returned':'திரும்பிவிட்டீர்கள்'};
  function t(s){return /^ta/i.test(language())?(ta[s]||s):s;}
  function el(tag,cls,txt){var n=doc.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;}
  function btn(cls,icon,label){var b=el('button',cls);b.type='button';if(icon){var i=el('span','bkn-icon',icon);i.setAttribute('aria-hidden','true');b.appendChild(i);}var text=el('span','bkn-text',label);b.appendChild(text);return b;}
  function setLabel(b,label){var x=b.querySelector('.bkn-text');if(x)x.textContent=label;}
  function publicURL(url){try{var u=new URL(url,location.href);return u.origin===location.origin&&!(u.pathname.split('/').some(function(p){return /^(next|config|account|login|checkout|cart)$/i.test(p);}))&&(o.publicPaths||['/','/preview','/now','/the-artist','/artworks','/awaken','/archive','/engage','/live','/statement']).indexOf(u.pathname.replace(/\/$/,'')||'/')>=0&&!/^#(?:next|private|proposal)/i.test(u.hash);}catch(e){return false;}}
  function currentSection(){
    var sections=Array.from(mount.querySelectorAll('section[id]')).filter(function(n){return labels[n.id]||n.id==='artist-statement';}).filter(function(n){return n.getClientRects().length;});
    var cutoff=145,selected=sections[0];
    sections.forEach(function(n){if(n.getBoundingClientRect().top<=cutoff)selected=n;});
    return selected||null;
  }
  function crumb(){var section=currentSection(),id=section?section.id:'top',a=o.archiveContext?o.archiveContext():null;
    var label=(o.sectionLabel&&o.sectionLabel(id))||labels[id]||(id==='artist-statement'?'Statement':'Home');
    if(a&&a.viewer){return id==='archive'?['Archive',a.tab,a.project,a.title].filter(Boolean):[label,a.title].filter(Boolean);}
    if(id==='archive'&&a)return ['Archive',a.tab,a.project].filter(Boolean);
    return [label];
  }
  function focusToken(n){if(!n||!n.getAttribute||!mount.contains(n))return null;
    return {id:n.id||'',av:n.getAttribute('data-av')||'',href:n.getAttribute('href')||'',aria:n.getAttribute('aria-label')||'',text:(n.textContent||'').trim().slice(0,100)};
  }
  function findFocus(f){if(!f)return null;
    if(f.id){var id=root.getElementById(f.id);if(id)return id;}
    var candidates=Array.from(mount.querySelectorAll('a,button,input,select,[tabindex]'));
    return candidates.find(function(n){return f.av&&n.getAttribute('data-av')===f.av&&(!f.text||(n.textContent||'').trim().slice(0,100)===f.text);})
      ||candidates.find(function(n){return f.href&&n.getAttribute('href')===f.href&&(n.textContent||'').trim().slice(0,100)===f.text;})
      ||candidates.find(function(n){return f.aria&&n.getAttribute('aria-label')===f.aria;})||null;
  }
  function captureAnchor(){
    var nodes=Array.from(mount.querySelectorAll('[data-y],section[id],article[id],h3[id],h4[id]')).filter(function(n){return n.getClientRects().length;});
    var eligible=nodes.filter(function(n){return n.getBoundingClientRect().top<=160&&n.getBoundingClientRect().bottom>0;});
    var n=eligible[eligible.length-1]||currentSection();if(!n)return null;
    return {id:n.id||'',year:n.getAttribute('data-y')||'',offset:n.getBoundingClientRect().top};
  }
  function capture(target){
    if(!publicURL(location.href))return null;
    return {url:location.pathname+location.search+location.hash,path:location.pathname,x:win.scrollX||0,y:win.scrollY||0,width:win.innerWidth,anchor:captureAnchor(),component:o.getComponentState?o.getComponentState():{},archive:o.getArchiveState?o.getArchiveState():null,crumb:crumb(),focus:focusToken(target||root.activeElement),ts:Date.now()};
  }
  var style=el('style');style.textContent=[
    '.bkn-wrap{position:fixed;right:clamp(12px,2vw,28px);bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:1800;font-family:Montserrat,system-ui,sans-serif;color:#f5f5f0;max-width:calc(100vw - 24px);display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none}',
    '.bkn-wrap[hidden]{display:none!important}.bkn-wrap *{box-sizing:border-box}.bkn-dock,.bkn-panel,.bkn-crumb{pointer-events:auto}',
    '.bkn-dock{display:flex;align-items:center;gap:4px;padding:4px;border:1px solid #a38a4470;border-radius:30px;background:#171719f5;box-shadow:0 6px 24px #0003}',
    '.bkn-wrap button{font:inherit;cursor:pointer;border:0;background:transparent;color:#f5f5f0;display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;line-height:1.15;padding:8px 13px;font-size:12px;font-weight:500;border-radius:22px}',
    '.bkn-wrap button:focus-visible{outline:2px solid #f0ce6c;outline-offset:2px}.bkn-wrap button:hover{background:#ffffff12}.bkn-wrap button:disabled{opacity:.42;cursor:default}',
    '.bkn-icon{color:#d4af37;font-size:20px;line-height:1;font-family:system-ui,sans-serif}.bkn-logo{width:44px;height:44px!important;padding:0!important;border:1px solid #d4af3780!important}.bkn-logo img{display:block;width:42px;height:42px;object-fit:contain}.bkn-logo .bkn-text{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}',
    '.bkn-now{display:none!important}.bkn-crumb{max-width:min(420px,calc(100vw - 24px));font-size:11px;font-weight:500;line-height:1.4;padding:7px 12px;border:1px solid #d4af3740;border-radius:5px;background:#171719ed;color:#ddd;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '.bkn-crumb[hidden]{display:none}.bkn-panel[hidden]{display:none!important}.bkn-panel{width:min(292px,calc(100vw - 24px));padding:15px;background:#19191b;color:#f5f5f0;border:1px solid #d4af3759;box-shadow:0 10px 35px #0005;border-radius:13px}',
    '.bkn-panel-title{font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#d4af37;margin:0 0 7px}.bkn-location{font-size:13px;line-height:1.5;overflow-wrap:anywhere;padding-bottom:12px;border-bottom:1px solid #ffffff19;margin-bottom:7px}.bkn-panel button{width:100%;justify-content:flex-start;border-radius:7px;padding:10px 8px;min-height:44px;font-size:13px;text-align:left}.bkn-panel .bkn-return{color:#f1d481}.bkn-panel .bkn-return .bkn-text{overflow-wrap:anywhere}.bkn-close-panel{position:absolute;top:9px;right:9px;width:44px;min-height:44px;background:transparent;border:0}',
    '.bkn-status{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}',
    '@media(max-width:760px){.bkn-wrap{right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));gap:5px}.bkn-now{display:flex!important}.bkn-dock{gap:2px}.bkn-wrap button{padding:8px 10px;font-size:12px;min-width:44px}.bkn-panel{width:min(312px,calc(100vw - 24px));max-height:calc(100dvh - 105px - env(safe-area-inset-bottom,0px));overflow:auto;padding:15px}.bkn-crumb{max-width:calc(100vw - 28px);font-size:10px}}',
    '@media(prefers-reduced-motion:reduce){.bkn-wrap *{animation:none!important;transition:none!important}}'
  ].join('\n');(root.nodeType===9?root.head:root).appendChild(style);
  var box=el('div','bkn-wrap'),status=el('div','bkn-status');status.setAttribute('role','status');status.setAttribute('aria-live','polite');box.appendChild(status);
  var panel=el('nav','bkn-panel');panel.id='bkn-panel';panel.hidden=true;panel.setAttribute('aria-label','Navigation');
  var panelTitle=el('p','bkn-panel-title','Your location'),locationLabel=el('p','bkn-location');panel.append(panelTitle,locationLabel);
  var panelBack=btn('bkn-return','←','Back to where I left'),home=btn('','⌂','Home'),now=btn('','◉','Now'),top=btn('','↑','Back to top');
  panel.append(panelBack,home,now,top);box.appendChild(panel);
  var crumbNode=el('div','bkn-crumb');crumbNode.setAttribute('aria-label','Current location');box.appendChild(crumbNode);
  var dock=el('div','bkn-dock'),back=btn('bkn-back','←','Back'),quickNow=btn('bkn-now','◉','Now'),logo=btn('bkn-logo',null,'Navigation');logo.setAttribute('aria-label','Navigation');logo.setAttribute('aria-expanded','false');logo.setAttribute('aria-controls','bkn-panel');var im=el('img','');im.alt='';im.src=o.logo;logo.appendChild(im);dock.append(back,quickNow,logo);box.appendChild(dock);(root.nodeType===9?root.body:root).appendChild(box);
  function menu(yes,focus){opened=yes;panel.hidden=!yes;logo.setAttribute('aria-expanded',String(yes));if(focus){if(yes)(journey.canBack()?panelBack:home).focus();else logo.focus();}update();}
  function update(){
    var c=crumb(),prev=journey.peek(),text=c.map(t).join(' › '),active=root.activeElement;
    var modal=Array.from(root.querySelectorAll('[aria-modal="true"],dialog[open]')).some(function(n){return n.getClientRects().length;});
    var keyboard=win.innerWidth<=760&&active&&/^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)&&!(active.type==='button'||active.type==='checkbox');
    var privatePage=!publicURL(location.href),intro=o.isIntro&&o.isIntro();box.hidden=!!(modal||keyboard||privatePage||intro);
    if(box.hidden&&opened)menu(false,false);
    panelTitle.textContent=t('Your location');locationLabel.textContent=text;crumbNode.textContent=text;
    crumbNode.hidden=opened||c[0]!=='Archive';
    back.disabled=panelBack.disabled=busy||!journey.canBack();back.title=journey.canBack()?t('Back to where I left'):t('No previous location');
    setLabel(back,t('Back'));setLabel(quickNow,t('Now'));setLabel(home,t('Home'));setLabel(now,t('Now'));setLabel(top,t('Back to top'));
    setLabel(panelBack,t('Back to where I left')+(prev&&prev.crumb&&prev.crumb.length?' · '+prev.crumb.map(t).join(' › '):''));
    logo.setAttribute('aria-label',t('Navigation'));panel.setAttribute('aria-label',t('Navigation'));
  }
  function schedule(){if(frame)return;frame=win.requestAnimationFrame(function(){frame=0;update();});}
  function record(target,viewerIntent){if(busy)return false;return journey.record(capture(target),!!viewerIntent);}
  function scrollRestore(s){
    var old=doc.documentElement.style.scrollBehavior;doc.documentElement.style.scrollBehavior='auto';
    var y=s.y;
    if(s.anchor&&Math.abs(win.innerWidth-s.width)>30){var a=s.anchor.id?root.getElementById(s.anchor.id):Array.from(mount.querySelectorAll('[data-y]')).find(function(n){return n.getAttribute('data-y')===s.anchor.year;});if(a&&a.getClientRects().length)y=win.scrollY+a.getBoundingClientRect().top-s.anchor.offset;}
    win.scrollTo(s.x||0,Math.max(0,y||0));doc.documentElement.style.scrollBehavior=old;
    var f=findFocus(s.focus);if(f&&f.getClientRects().length)try{f.focus({preventScroll:true});}catch(e){}
  }
  function restore(s){
    busy=true;menu(false,false);
    if(s.path!==location.pathname){
      journey.setPending(s);
      location.assign(s.url);
      return;
    }
    function finish(){
      try{history.replaceState(history.state,'',s.url);}catch(e){}
      // Let redraw complete before measuring the origin. Never jump a second time after user input.
      win.requestAnimationFrame(function(){win.requestAnimationFrame(function(){scrollRestore(s);busy=false;status.textContent=t('Returned');update();});});
    }
    try{o.restoreState(s,finish);}catch(e){finish();}
  }
  function goBack(){if(busy||!journey.canBack())return false;var s=journey.pop();if(!publicURL(s.url)){update();return false;}restore(s);return true;}
  function goPlace(which){if(busy)return;record(root.activeElement,false);menu(false,false);o.go(which);update();}
  back.addEventListener('click',goBack);panelBack.addEventListener('click',goBack);
  quickNow.addEventListener('click',function(){goPlace('now');});now.addEventListener('click',function(){goPlace('now');});home.addEventListener('click',function(){goPlace('home');});top.addEventListener('click',function(){goPlace('top');});
  logo.addEventListener('click',function(){menu(!opened,true);});
  root.addEventListener('keydown',function(e){if(opened&&e.key==='Escape'){e.preventDefault();e.stopPropagation();menu(false,true);}});
  root.addEventListener('click',function(e){
    var hit=e.composedPath?e.composedPath()[0]:e.target;if(!hit||!hit.closest)return;
    if(box.contains(hit))return;
    if(opened)menu(false,false);
    if(busy||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
    var a=hit.closest('a[href]'),b=hit.closest('[data-av],button.work');
    if(a){
      var h=a.getAttribute('href')||'',target=a.getAttribute('target');
      if(!h||a.hasAttribute('download')||(target&&target!=='_self')||!publicURL(a.href))return;
      if(h.charAt(0)==='#'||new URL(a.href).pathname!==location.pathname)record(a,/^#(?:BK-|DOC-|PR-\d{4}-\d{2}-\d{3}$)/.test(new URL(a.href).hash));
    }else if(b){
      var av=b.getAttribute('data-av')||'';
      if(/^(tab|proj|work|doc|item):/.test(av)||b.matches('button.work'))record(b,/^(work|doc|item):/.test(av)||b.matches('button.work'));
    }
  },true);
  win.addEventListener('scroll',schedule,{passive:true});win.addEventListener('resize',schedule,{passive:true});root.addEventListener('focusin',schedule);root.addEventListener('focusout',schedule);
  update();
  return {record:record,update:update,back:goBack,canBack:journey.canBack,consumeIntent:journey.consumeIntent,isRestoring:function(){return busy;},
    restorePending:function(){var s=journey.takePending(location.pathname);if(s&&publicURL(s.url)){restore(s);return true;}return false;}};
}
if(typeof module!=='undefined'&&module.exports)module.exports={createBKJourney:createBKJourney,createBKNavigation:createBKNavigation};
  /* ---------- the public archive: Chronology · Catalogue · Projects · Documents & Media ----------
   Data: data/archive.json (works + projects, published from the archive app) and data/record.json (chronology + documents).
   Every record has an address: #BK-YYYY-NNN (work) · #PR-YYYY-NN (project) · #PR-YYYY-NN-NNN (project item) · #DOC-YYYY-NN (document)
   · #chronology · #chronology-YYYY · #catalogue · #projects · #documents. Any link to one of these, anywhere on the site, opens the record:
   works and documents open in the viewer on the page you are on; the rest go to the Archive. */
var ARCHIVE = (function () {
  var ROOT_URL = BASE.replace(/assets\/$/, '');
  var IMG = BASE + 'archive/';
  var CSS_AV = [
    '.av{display:flex;flex-direction:column;gap:28px;background:#F5F1E8;color:#1F1D1A;padding:clamp(28px,5vw,56px) clamp(16px,4vw,48px);margin-top:40px}',
    '.av-head{display:flex;flex-direction:column;gap:20px}',
    '.av .btn-line{color:#8A6D12;border-color:#8A6D12}.av .btn-line:hover{background:#8A6D12;color:#FFFDF8}',
    '.av-head h3{margin:6px 0 0;font-size:clamp(26px,3vw,36px);font-weight:600;line-height:1.2}',
    '.av-head p{margin:8px 0 0;font-size:15px;line-height:1.7;color:#4A463E;max-width:680px}',
    '.av-tabs{display:flex;flex-wrap:wrap;border-bottom:1px solid #D8CDB2;gap:0 4px}',
    '.av-tabs button{font:inherit;font-size:12px;letter-spacing:3px;text-transform:uppercase;padding:14px 18px 12px;background:transparent;color:#4A463E;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;cursor:pointer;min-height:44px}',
    '.av-tabs button[aria-selected=true]{color:#8A6D12;border-bottom-color:#8A6D12}',
    '.av-tabs button:hover{color:#1F1D1A}',
    '@media(max-width:560px){.av-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.av-tabs::-webkit-scrollbar{display:none}.av-tabs button{flex:none;padding:12px 12px 10px;letter-spacing:2px}}',
    '.av-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}',
    '.av-bar input{flex:1 1 220px;min-width:0;font:inherit;font-size:15px;padding:12px 14px;background:#FFFDF8;border:1px solid #D8CDB2;color:#1F1D1A}',
    '.av-bar input::placeholder{color:#857C69}',
    '.av-bar select{font:inherit;font-size:14px;padding:12px 10px;background:#FFFDF8;border:1px solid #D8CDB2;color:#1F1D1A;max-width:100%}',
    '.av-chips{display:flex;flex-wrap:wrap;gap:8px}',
    '.av-chips button{font:inherit;font-size:11px;letter-spacing:2px;text-transform:uppercase;padding:9px 12px;background:transparent;border:1px solid #D8CDB2;color:#4A463E;cursor:pointer}',
    '.av-chips button[aria-pressed=true]{background:#1F1D1A;border-color:#1F1D1A;color:#F5F1E8;font-weight:600}',
    '.av-count{font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#6E675A}',
    '.av-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px 20px}',
    '@media(max-width:560px){.av-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 12px}}',
    '.av-card{display:flex;flex-direction:column;gap:8px;background:none;border:0;padding:0;text-align:left;color:inherit;font:inherit;cursor:pointer;min-width:0}',
    '.av-card .im{aspect-ratio:1;background:#ECE5D4;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:10px}',
    '.av-card img{max-width:100%;max-height:100%;object-fit:contain;display:block;transition:transform .3s}',
    '.av-card:hover img,.av-card:focus-visible img{transform:scale(1.03)}',
    '.av-card.flash .im{outline:2px solid #8A6D12}',
    '.av-no{font-size:11px;letter-spacing:1.5px;color:#8A6D12;font-variant-numeric:tabular-nums}',
    '.av-t{font-size:14px;line-height:1.4;font-weight:500;overflow-wrap:anywhere}',
    '.av-y{font-size:12px;color:#6E675A;line-height:1.5}',
    '.av-more{align-self:center}',
    '.av-empty{padding:32px;border:1px dashed #D8CDB2;text-align:center;color:#6E675A}',
    /* documents */
    '.av-doc .im{aspect-ratio:4/3}',
    '.av-paper{width:100%;height:100%;box-sizing:border-box;background:#F5F1E8;color:#1A1A1D;display:flex;flex-direction:column;justify-content:space-between;padding:14px;text-align:left}',
    '.av-paper .k{font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:#8A6D12}',
    '.av-paper .tt{font-size:13px;line-height:1.35;font-weight:500;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}',
    '.av-paper .r{font-size:9px;letter-spacing:2px;text-transform:uppercase;color:#6B6B6B}',
    /* chronology */
    '.av-dec{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:13px;letter-spacing:2px}',
    '.av-dec a{color:#6E675A;text-decoration:none;padding:6px 0;border-bottom:1px solid transparent}',
    '.av-dec a:hover{color:#8A6D12;border-bottom-color:#8A6D12}',
    '.av-chron{display:flex;flex-direction:column}',
    '.av-yr{display:grid;grid-template-columns:120px minmax(0,1fr) 220px;gap:8px 32px;padding:28px 0;border-top:1px solid #E2D9C3;scroll-margin-top:130px}',
    '.av-yr .yy{font-size:34px;font-weight:300;color:#8A6D12;line-height:1;font-variant-numeric:tabular-nums}',
    '.av-yr .ev{display:flex;flex-direction:column;gap:14px}',
    '.av-e{display:flex;flex-direction:column;gap:6px;padding-left:16px;border-left:2px solid #D8CDB2}',
    '.av-e.k-award{border-left-color:#8A6D12}',
    '.av-e .m{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#857C69}',
    '.av-e .x{font-size:16px;line-height:1.6;color:#2E2B26}',
    '.av-ln{display:flex;flex-wrap:wrap;gap:6px}',
    '.av-ln a{font-size:11px;letter-spacing:1px;color:#8A6D12;text-decoration:none;border:1px solid #C9B98A;padding:5px 9px;line-height:1.3;max-width:100%;overflow-wrap:anywhere}',
    '.av-ln a:hover,.av-ln a:focus-visible{background:#8A6D12;color:#FFFDF8;border-color:#8A6D12}',
    '.av-yr .th{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;align-content:start}',
    '.av-yr .th a{display:block;aspect-ratio:1;background:#ECE5D4;overflow:hidden}',
    '.av-yr .th img{width:100%;height:100%;object-fit:cover;display:block;opacity:.9;transition:opacity .2s}',
    '.av-yr .th a:hover img{opacity:1}',
    '@media(max-width:900px){.av-yr{grid-template-columns:84px minmax(0,1fr)}.av-yr .th{grid-column:2;grid-template-columns:repeat(4,1fr)}}',
    '@media(max-width:560px){.av-yr{grid-template-columns:1fr;gap:14px;padding:22px 0}.av-yr .yy{font-size:28px}.av-yr .th{grid-column:1;grid-template-columns:repeat(4,1fr)}.av-e .x{font-size:15px}}',
    /* projects */
    '.av-pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px}',
    '.av-pcard{display:flex;flex-direction:column;background:#FFFDF8;border:1px solid #D8CDB2;border-top:3px solid #8A6D12;text-align:left;padding:0;color:inherit;font:inherit;cursor:pointer}',
    '.av-pcard .im{aspect-ratio:16/10;overflow:hidden;background:#ECE5D4}',
    '.av-pcard .im img{width:100%;height:100%;object-fit:cover;display:block}',
    '.av-pcard .b{padding:20px 22px 24px;display:flex;flex-direction:column;gap:8px}',
    '.av-pcard .t{font-size:20px;font-weight:600;line-height:1.3}',
    '.av-pcard .s{font-size:14px;line-height:1.6;color:#4A463E}',
    '.av-proj{display:flex;flex-direction:column;gap:24px}',
    '.av-back{align-self:flex-start}',
    '.av-proj h4{margin:0;font-size:clamp(24px,3vw,32px);font-weight:600;line-height:1.25}',
    '.av-proj .sub{margin:0;font-size:17px;line-height:1.6;color:#4A463E;max-width:760px}',
    '.av-facts{display:grid;grid-template-columns:max-content minmax(0,1fr);gap:8px 20px;font-size:14px;line-height:1.6;max-width:820px}',
    '.av-facts dt{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8A6D12;padding-top:3px}',
    '.av-facts dd{margin:0;color:#2E2B26}',
    '@media(max-width:560px){.av-facts{grid-template-columns:1fr;gap:2px}.av-facts dd{margin-bottom:10px}}',
    '.av-sum{margin:0;font-size:16px;line-height:1.8;color:#2E2B26;max-width:760px}',
    '.av-stage{display:flex;flex-direction:column;gap:12px}',
    '.av-stage .sh{font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#8A6D12;border-bottom:1px solid #D8CDB2;padding-bottom:8px}',
    '.av-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:16px}',
    '@media(max-width:560px){.av-tiles{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}',
    '.av-tile{display:flex;flex-direction:column;gap:6px;background:none;border:0;padding:0;text-align:left;color:inherit;font:inherit;cursor:pointer;min-width:0}',
    '.av-tile .im{position:relative;aspect-ratio:4/3;background:#ECE5D4;border:1px solid #E2D9C3;overflow:hidden;display:flex;align-items:center;justify-content:center;color:#857C69;font-size:11px;letter-spacing:2px;text-transform:uppercase}',
    '.av-tile.key .im{border-color:#8A6D12}',
    '.av-tile .im img{width:100%;height:100%;object-fit:cover;display:block}',
    '.av-tile .n{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.65);color:#fff;font-size:10px;padding:2px 6px}',
    '.av-tile .tt{font-size:13px;line-height:1.4;overflow-wrap:anywhere}',
    '.av-tile .d{font-size:11px;color:#6E675A}',
    '.av-also{display:flex;flex-direction:column;gap:10px;border-top:1px solid #E2D9C3;padding-top:20px}',
    '.av-also .sh{font-size:12px;letter-spacing:3px;text-transform:uppercase;color:#8A6D12}',
    /* viewer: the same viewer as the archive app. Framed · Detail · Certificate · Info, public fields only */
    '.av-v{position:fixed;inset:0;z-index:2000;background:#E8E4DC;color:#1A1510;display:flex;flex-direction:column;font-family:Montserrat,system-ui,sans-serif;--f-ui:Montserrat,Helvetica,Arial,sans-serif;--f-mono:Montserrat,Helvetica,Arial,sans-serif}',
    '.av-v .vin{display:flex;flex-direction:column;width:100%;max-width:1100px;margin:0 auto;padding:16px;gap:12px;box-sizing:border-box;flex:1;min-height:0}',
    '.av-v .vtop{display:flex;align-items:center;gap:8px;flex:none}',
    '.av-v .pos{font-size:12px;letter-spacing:.08em;color:#7A6A50;margin-right:auto;font-variant-numeric:tabular-nums}',
    '.av-v .vtabs{display:flex;border:1px solid #B8B0A0;border-radius:2px;overflow:hidden}',
    '.av-v .vtabs button{font:inherit;min-height:34px;padding:0 12px;border:0;background:transparent;color:#8A7F6E;font-size:11px;letter-spacing:.12em;font-weight:500;text-transform:uppercase;cursor:pointer}',
    '.av-v .vtabs button[aria-selected=true]{background:rgba(0,0,0,.1);color:#1A1510}',
    '.av-v .vbtn{font:inherit;min-height:34px;padding:0 12px;border-radius:2px;font-size:11px;letter-spacing:.12em;font-weight:500;text-transform:uppercase;cursor:pointer;border:1px solid #B8B0A0;background:rgba(255,255,255,.6);color:#2A2520;text-decoration:none;display:inline-flex;align-items:center}',
    '.av-v .vbtn:hover{border-color:#2A2520}',
    '.av-v .vbtn.gold{border-color:#A6812A;color:#8A6D12}',
    '.av-v .vmain{flex:1 1 0;min-height:0;position:relative;display:flex;align-items:center;justify-content:center;padding:40px 60px}',
    '.av-v .vmain>img{max-width:100%;max-height:calc(100% - 32px);object-fit:contain;display:block;user-select:none;cursor:zoom-in;background:#fff;box-shadow:0 0 0 10px #F5F2EC,0 0 0 11px #C8BFA8,0 0 0 28px #F5F2EC,0 0 0 29px #C8BFA8,0 6px 48px rgba(0,0,0,.28)}',
    '.av-v .vmain>img.plain{background:none;box-shadow:0 6px 30px rgba(0,0,0,.2)}',
    '.av-v .vmain .av-paper{background:#FFFDF8;border:1px solid #D8CDB2;width:min(520px,100%);height:auto;min-height:280px;padding:36px;gap:24px;box-sizing:border-box}',
    '.av-v .vmain .av-paper .tt{font-size:22px;-webkit-line-clamp:unset;display:block}',
    '.av-v .vmain .av-paper .nt{font-size:15px;line-height:1.7;color:#4A463E}',
    '.av-v .varr{position:fixed;top:50%;transform:translateY(-50%);width:40px;height:56px;border-radius:2px;font-size:20px;cursor:pointer;background:rgba(180,170,155,.5);border:1px solid #B8B0A0;color:#2A2520;z-index:2}',
    '.av-v .varr:hover{background:rgba(180,170,155,.85)}',
    '.av-v .varr.l{left:20px}.av-v .varr.r{right:20px}',
    '.av-v .vstrip{flex:none;display:flex;gap:8px;overflow-x:auto;padding:2px 0 4px;justify-content:center}',
    '.av-v .vstrip button{width:72px;height:54px;flex:none;border:2px solid transparent;border-radius:2px;overflow:hidden;cursor:pointer;background:rgba(0,0,0,.08);padding:0}',
    '.av-v .vstrip button.on{border-color:#A6812A}',
    '.av-v .vstrip img{width:100%;height:100%;object-fit:cover;display:block}',
    '.av-v .vcap{flex:none;padding-top:10px;border-top:1px solid #C8BFA8;display:flex;gap:6px 16px;flex-wrap:wrap;align-items:baseline}',
    '.av-v .vcap .t{font-size:17px;font-weight:500;margin-right:auto;line-height:1.35}',
    '.av-v .vcap .m{font-size:13px;color:#7A6A50;line-height:1.6}',
    '.av-v .vcap .av-ln{flex-basis:100%}',
    '.av-v.cert .varr,.av-v.cert .vstrip,.av-v.info .varr,.av-v.info .vstrip{display:none}',
    '.av-v .vcert{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}',
    '.av-v .vcert-box{flex:none;line-height:0;box-shadow:0 0 0 10px #F5F2EC,0 0 0 11px #C8BFA8,0 0 0 28px #F5F2EC,0 0 0 29px #C8BFA8,0 6px 48px rgba(0,0,0,.28)}',
    '.av-v .vcert-box .coa{line-height:normal}',
    '.av-v .vinfo{position:absolute;inset:0;overflow-y:auto;display:flex;justify-content:center;padding:8px 0 24px}',
    '.av-v .ip{width:100%;max-width:620px;background:#FBF9F4;box-shadow:0 6px 40px rgba(0,0,0,.14);padding:44px 48px 40px;align-self:flex-start;color:#1F1D1A;box-sizing:border-box}',
    '.av-v .ip-inv{font-size:11px;letter-spacing:.14em;color:#9A7B2E}',
    '.av-v .ip-t{font-size:24px;font-weight:300;line-height:1.25;margin-top:10px}',
    '.av-v .ip-t span{color:#7A6A50}',
    '.av-v .ip-m{font-size:13px;color:#5C5346;margin-top:8px;line-height:1.6}',
    '.av-v .ip-rule{width:36px;height:1px;background:#B8963A;margin:24px 0}',
    '.av-v .ip-story{font-size:16px;line-height:1.75;font-weight:300;white-space:pre-line}',
    '.av-v .ip-none{font-size:14px;color:#8A7F6E;font-style:italic}',
    '.av-v .ip dl{margin:26px 0 0;display:grid;grid-template-columns:150px 1fr;column-gap:20px}',
    '.av-v .ip dt{font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#9A7B2E;padding:11px 0;border-top:1px solid #E4DCC8}',
    '.av-v .ip dd{margin:0;font-size:14px;line-height:1.6;padding:9px 0;border-top:1px solid #E4DCC8;white-space:pre-line}',
    '@media(max-width:640px){.av-v .vtop{flex-wrap:wrap;row-gap:10px}.av-v .vtabs{order:3;width:100%}.av-v .vtabs button{flex:1;padding:0 4px}.av-v .vmain{padding:30px 34px}.av-v .varr.l{left:6px}.av-v .varr.r{right:6px}.av-v .ip{padding:28px 22px}.av-v .ip dl{grid-template-columns:1fr}.av-v .ip dt{padding-bottom:0}.av-v .ip dd{border-top:0;padding-top:4px}}',
    /* detail: full screen, drag to move, scroll / pinch / buttons to zoom */
    '.av-d{position:fixed;inset:0;z-index:2100;background:#1A1816;overflow:hidden;touch-action:none;font-family:Montserrat,system-ui,sans-serif}',
    '.av-d .stg{position:absolute;inset:0;cursor:grab}',
    '.av-d .stg.drag{cursor:grabbing}',
    '.av-d .stg img{position:absolute;left:0;top:0;transform-origin:0 0;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none}',
    '.av-d .bar{position:absolute;right:16px;top:calc(16px + env(safe-area-inset-top,0px));display:flex;gap:6px;align-items:center;background:rgba(20,18,16,.78);border:1px solid rgba(255,255,255,.14);padding:6px;border-radius:2px;color:#fff;font-size:12px;z-index:2;white-space:nowrap}',
    '.av-d .bar button{font:inherit;min-width:34px;min-height:32px;background:transparent;border:1px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;border-radius:2px;font-size:12px;letter-spacing:.06em;padding:0 10px}',
    '.av-d .bar button:hover{border-color:#fff}',
    '.av-d .z{min-width:44px;text-align:center}',
    '.av-d .n{color:rgba(255,255,255,.55);padding:0 4px}',
    '.av-d .arr{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:56px;border-radius:2px;font-size:20px;cursor:pointer;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.2);color:#fff;z-index:2}',
    '.av-d .arr.l{left:20px}.av-d .arr.r{right:20px}',
    '.av-d .hint{position:absolute;bottom:calc(20px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);color:rgba(255,255,255,.6);font-size:11px;letter-spacing:.12em;text-transform:uppercase;pointer-events:none;transition:opacity .8s;z-index:2;white-space:nowrap}',
    '@media(max-width:640px){.av-d .bar{right:8px;gap:4px}.av-d .bar button{padding:0 8px}.av-d .arr.l{left:6px}.av-d .arr.r{right:6px}.av-d .hint{font-size:10px;letter-spacing:.06em;white-space:normal;width:calc(100% - 32px);text-align:center;line-height:1.6}}',
    '.coa{position:relative;width:210mm;height:296mm;box-sizing:border-box;background:#F7F2E7;color:#1F1D1A;font-family:var(--f-ui);overflow:hidden;flex:none;text-align:center}',
    '.coa .bg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}',
    '.coa .in{position:absolute;inset:0;padding:18mm 26mm 14mm;display:flex;flex-direction:column;align-items:center}',
    '.coa .in>*{flex:none}',
    '.coa.blank{background:#fff}',
    '.coa.blank .bg,.coa.blank .mk,.coa.blank .wm,.coa.blank .ttl,.coa.blank .rule{opacity:.22}',
    '.coa .mk{height:19mm;width:auto;display:block}',
    '.coa .wm{margin-top:3.2mm;font-size:13pt;font-weight:300;letter-spacing:.2em;padding-left:.2em;color:#A8862A;line-height:1}',
    '.coa .ttl{margin-top:5.5mm;font-size:7.5pt;font-weight:400;letter-spacing:.42em;padding-left:.42em;text-transform:uppercase;color:#1F1D1A}',
    '.coa .rule{width:14mm;height:0;border-top:.25mm solid #B8963A;margin:3.4mm auto 0}',
    '.coa .no{margin-top:3mm;font-size:7pt;letter-spacing:.24em;padding-left:.24em;color:#8A7238}',
    '.coa .rep{margin-top:1.4mm;font-size:6.5pt;letter-spacing:.06em;color:#B3261E}',
    '.coa .pic{margin-top:5.5mm;flex:none;display:block;background:#FFFDF8;border:.25mm solid #D8CDB2;outline:.25mm solid #D8CDB2;outline-offset:1.3mm;box-sizing:border-box;padding:3mm}',
    '.coa .pic img{display:block;width:auto;height:auto;max-width:106mm;max-height:56mm}',
    '.coa .pic.pages{display:flex;gap:2.5mm;align-items:flex-start}',
    '.coa .pic.pages img{border:.2mm solid #E4DCC8}',
    '.coa .pic span{display:flex;align-items:center;justify-content:center;width:90mm;height:60mm;color:#9A9180;font-size:8pt;letter-spacing:.1em}',
    '.coa .wt{margin-top:5.5mm;font-size:19pt;font-weight:300;letter-spacing:.02em;line-height:1.2;max-width:150mm}',
    '.coa .wy{font-weight:200}',
    '.coa .by{margin-top:1.8mm;font-size:8.5pt;font-weight:300;letter-spacing:.06em;color:#5C564B}',
    '.coa .facts{margin-top:4.5mm;width:132mm;display:grid;grid-template-columns:44mm minmax(0,1fr);text-align:left;font-size:8.5pt;line-height:1.35}',
    '.coa .facts div{padding:1.55mm 0;border-top:.15mm solid #DDD3BC}',
    '.coa .facts div:nth-last-child(-n+2){border-bottom:.15mm solid #DDD3BC}',
    '.coa .facts .k{font-size:6.3pt;letter-spacing:.2em;text-transform:uppercase;color:#8A7238;padding-right:4mm;padding-top:1.9mm}',
    '.coa .facts .v{overflow-wrap:anywhere;font-weight:400}',
    '.coa .st{margin-top:4.5mm;max-width:138mm;font-size:8.5pt;line-height:1.75;font-weight:300;color:#2E2B26}',
    '.coa .sign{margin-top:auto;display:flex;flex-direction:column;align-items:center}',
    '.coa .sign .seal{margin:3.5mm auto 0}',
    '.coa .sg{width:72mm}',
    '.coa .line{height:11mm;border-bottom:.25mm solid #1F1D1A}',
    '.coa .cap{margin-top:1.8mm;font-size:6.3pt;letter-spacing:.2em;padding-left:.2em;text-transform:uppercase;color:#6E675A;line-height:1.7}',
    '.coa .cap b{display:block;font-weight:400;letter-spacing:.04em;padding-left:0;text-transform:none;font-size:8.5pt;color:#1F1D1A}',
    '.coa .seal{width:22mm;height:22mm;margin:0 auto 1mm;display:block}',
    '.coa .seal svg{width:100%;height:100%;display:block}',
    '.coa .seal .proto{display:block;margin-top:.8mm;font-size:4.5pt;letter-spacing:.2em;text-transform:uppercase;color:#B3261E;opacity:.7}',
    '.coa .fine{margin-top:4mm;max-width:150mm;font-size:5.8pt;line-height:1.6;letter-spacing:.03em;color:#7A7262}'
  ].join('\n');

  var TABS = [['chronology', 'Chronology'], ['catalogue', 'Catalogue'], ['projects', 'Projects'], ['documents', 'Documents & Media']];
  var HEAD = {
    chronology: ['The life, year by year', 'Schooling, training, exhibitions, prizes, projects and works, in order. Every entry links to its record.'],
    catalogue: ['Catalogue of works', 'Every public work, by its catalogue number. The same number appears on its certificate of authenticity.'],
    projects: ['Projects', 'Commissions and collaborations, from first idea to reception.'],
    documents: ['Documents & Media', 'Photographs, press, certificates, programmes and video, open to all. Scans of the remaining originals are coming soon.']
  };
  var ITEM_KIND = { document: 'Programme', press: 'Press', video: 'Video', batch: 'Photographs', note: 'Note', prototype: 'Prototype' };

  var data = null, rec = null, idx = {}, back = {}, loading = null, R = null, el = null, waiting = [];
  var st = { tab: 'chronology', q: '', cat: '', dec: '', shown: 24, proj: null, kind: '', dkind: '', flash: '' }, viewer = null;

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* an image is {id} (archive web copies -s/-l) or {a} (site asset, one size) */
  function src(im, big) { if (!im) return ''; if (im.u) return im.u; if (im.a) return asset('/_blob/' + im.a); return IMG + im.id + (big ? '-l.webp' : '-s.webp'); }
  function img(im, alt, big) { return '<img loading="lazy" decoding="async" alt="' + esc(alt) + '" src="' + src(im, big) + '">'; }
  var MON = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function ym(s) { if (!s) return ''; var m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(s); if (!m) return s; return (m[3] ? +m[3] + ' ' : '') + (m[2] ? MON[+m[2]] + ' ' : '') + m[1]; }
  function visible() { return !!(el && el.getClientRects().length); }

  /* ---------- data ---------- */
  function load(cb) {
    if (data && rec) { if (cb) cb(); return; }
    if (cb) waiting.push(cb);
    if (loading) return;
    var j = function (u) { return fetch(ROOT_URL + u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); };
    loading = Promise.all([j('data/archive.json'), j('data/record.json').catch(function () { return { chronology: [], documents: [], kinds: {} }; })]).then(function (r) {
      data = r[0]; rec = r[1]; index();
      var w = waiting; waiting = []; w.forEach(function (f) { try { f(); } catch (e) {} });
      draw(); if (BK.rerender) BK.rerender();
    }).catch(function () { loading = null; if (el) el.innerHTML = ''; });
  }
  function index() {
    idx = {}; back = {};
    data.works.forEach(function (w) { idx[w.inv] = { type: 'work', rec: w, label: w.title, img: w.images && w.images[0] }; });
    data.projects.forEach(function (p) {
      idx[p.pid] = { type: 'project', rec: p, label: p.title, img: p.cover ? { id: p.cover } : null };
      (p.items || []).forEach(function (it) { idx[it.no] = { type: 'item', rec: it, proj: p, label: it.title, img: it.images && it.images[0] }; });
    });
    rec.documents.forEach(function (d) { idx[d.id] = { type: 'doc', rec: d, label: d.title, img: d.img ? { a: d.img } : null }; });
    rec.chronology.forEach(function (e) { (e.l || []).forEach(function (l) { if (typeof l === 'string') (back[l] = back[l] || []).push(e); }); });
  }
  function find(id) { return idx[id] || null; }
  /* title → catalogue number, for the curated Artworks section */
  function norm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9஀-௿]+/g, ' ').trim(); }
  function invFor(title, year) {
    if (!data) return '';
    var t = norm(title), hit = '';
    data.works.forEach(function (w) { if (!hit && norm(w.title) === t && (!year || String(w.year) === String(year))) hit = w.inv; });
    if (!hit) data.works.forEach(function (w) { if (!hit && norm(w.title) === t) hit = w.inv; });
    /* a view of a work ("Bird Sanctum, the nest") → the work itself, same year */
    if (!hit && title.indexOf(',') > 0) { var base = norm(title.split(',')[0]); data.works.forEach(function (w) { if (!hit && norm(w.title) === base && (!year || String(w.year) === String(year))) hit = w.inv; }); }
    return hit;
  }

  /* ---------- links ---------- */
  function linkLabel(l) {
    if (typeof l !== 'string') return esc(l.t) + ' →';
    var r = find(l); if (!r) return esc(l);
    var lab = r.type === 'doc' ? r.rec.kind + ' · ' + r.rec.title : r.label;
    return '<span style="opacity:.75">' + esc(l) + '</span> · ' + esc(lab.length > 52 ? lab.slice(0, 50) + '…' : lab);
  }
  function links(list) {
    list = (list || []).filter(function (l) { return typeof l !== 'string' || find(l); });
    if (!list.length) return '';
    return '<div class="av-ln">' + list.map(function (l) { return '<a href="#' + esc(typeof l === 'string' ? l : l.h.replace(/^#/, '')) + '">' + linkLabel(l) + '</a>'; }).join('') + '</div>';
  }
  function backLinks(id) {
    var ev = back[id] || [];
    if (!ev.length) return [];
    var yrs = []; ev.forEach(function (e) { if (yrs.indexOf(e.y) < 0) yrs.push(e.y); });
    return yrs.map(function (y) { return { h: '#chronology-' + y, t: 'Chronology · ' + y }; });
  }

  /* ---------- views ---------- */
  function draw() {
    if (!el) return;
    if (!data) { el.innerHTML = ''; return; }
    var hd = HEAD[st.tab];
    var h = '<div class="av"><div class="av-head"><div><div class="lbl" style="color:#8A6D12">The public record</div>' +
      '<h3>' + hd[0] + '</h3><p>' + hd[1] + '</p></div>' +
      '<div class="av-tabs" role="tablist">' + TABS.map(function (t) { return '<button type="button" role="tab" data-av="tab:' + t[0] + '" aria-selected="' + (st.tab === t[0]) + '">' + t[1] + '</button>'; }).join('') + '</div></div>';
    if (st.tab === 'chronology') h += chronology();
    else if (st.tab === 'catalogue') h += catalogue();
    else if (st.tab === 'documents') h += documents();
    else h += st.proj ? project() : projects();
    el.innerHTML = h + '</div>';
  }

  function chronology() {
    var kinds = rec.kinds || {}, q = st.q.trim().toLowerCase();
    var used = []; rec.chronology.forEach(function (e) { if (used.indexOf(e.k) < 0) used.push(e.k); });
    var list = rec.chronology.filter(function (e) {
      if (st.kind && e.k !== st.kind) return false;
      if (q && [e.y, e.span, e.d, e.t, (e.l || []).map(function (l) { var r = typeof l === 'string' && find(l); return (typeof l === 'string' ? l : l.t) + ' ' + (r ? r.label : ''); }).join(' ')].join(' ').toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var years = [], by = {};
    list.forEach(function (e) { if (!by[e.y]) { by[e.y] = []; years.push(e.y); } by[e.y].push(e); });
    years.sort(function (a, b) { return a - b; });
    var decs = []; years.forEach(function (y) { var d = Math.floor(y / 10) * 10; if (decs.indexOf(d) < 0) decs.push(d); });
    var h = '<div class="av-bar"><input type="search" data-av-q placeholder="Search the chronology…" aria-label="Search the chronology" value="' + esc(st.q) + '"></div>' +
      '<div class="av-chips" role="group" aria-label="Show">' + ['', ].concat(Object.keys(kinds).filter(function (k) { return used.indexOf(k) >= 0; })).map(function (k) {
        return '<button type="button" data-av="kind:' + k + '" aria-pressed="' + (st.kind === k) + '">' + esc(k ? kinds[k] : 'All') + '</button>';
      }).join('') + '</div>' +
      '<nav class="av-dec" aria-label="Decades">' + decs.map(function (d) { var y = years.filter(function (x) { return Math.floor(x / 10) * 10 === d; })[0]; return '<a href="#chronology-' + y + '">' + d + 's</a>'; }).join('') + '</nav>';
    if (!years.length) return h + '<div class="av-empty">Nothing matches.</div>';
    h += '<div class="av-chron">';
    years.forEach(function (y) {
      var ev = by[y], thumbs = [], seen = {};
      ev.forEach(function (e) { (e.l || []).forEach(function (l) { var r = typeof l === 'string' && find(l); if (r && r.img && !seen[l] && thumbs.length < 4) { seen[l] = 1; thumbs.push([l, r]); } }); });
      h += '<div class="av-yr" data-y="' + y + '" id="chronology-' + y + '"><div class="yy">' + y + '</div><div class="ev">' + ev.map(function (e) {
        var m = [e.span, e.d].filter(Boolean).join(' · ');
        return '<div class="av-e k-' + esc(e.k) + '"><div class="m">' + esc((m ? m + ' · ' : '') + (kinds[e.k] || e.k)) + '</div><div class="x">' + esc(e.t) + '</div>' + links(e.l) + '</div>';
      }).join('') + '</div><div class="th">' + thumbs.map(function (t) { return '<a href="#' + esc(t[0]) + '" title="' + esc(t[0] + ' · ' + t[1].label) + '">' + img(t[1].img, t[1].label) + '</a>'; }).join('') + '</div></div>';
    });
    return h + '</div>';
  }

  function works() {
    var q = st.q.trim().toLowerCase();
    return data.works.filter(function (w) {
      if (st.cat && w.category !== st.cat) return false;
      if (st.dec && String(Math.floor((w.year || 0) / 10) * 10) !== st.dec) return false;
      if (q && [w.inv, w.title, w.year, w.medium, w.category, w.series].join(' ').toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }
  function options(list, cur, label, fmt) { return '<option value="">' + label + '</option>' + list.map(function (v) { return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(fmt ? fmt(v) : v) + '</option>'; }).join(''); }
  function catalogue() {
    var cats = [], decs = [];
    data.works.forEach(function (w) { if (w.category && cats.indexOf(w.category) < 0) cats.push(w.category); var d = String(Math.floor((w.year || 0) / 10) * 10); if (w.year && decs.indexOf(d) < 0) decs.push(d); });
    cats.sort(); decs.sort();
    var list = works();
    var h = '<div class="av-bar"><input type="search" data-av-q placeholder="Search title, number, medium…" aria-label="Search the catalogue" value="' + esc(st.q) + '">' +
      '<select data-av-f="cat" aria-label="Category">' + options(cats, st.cat, 'All categories') + '</select>' +
      '<select data-av-f="dec" aria-label="Decade">' + options(decs, st.dec, 'All decades', function (d) { return d + 's'; }) + '</select></div>' +
      '<div class="av-count">' + list.length + (list.length === 1 ? ' work' : ' works') + '</div>';
    if (!list.length) return h + '<div class="av-empty">No works match.</div>';
    h += '<div class="av-grid">' + list.slice(0, st.shown).map(function (w) {
      var f = w.images && w.images[0];
      return '<button type="button" class="av-card' + (st.flash === w.inv ? ' flash' : '') + '" data-av="work:' + esc(w.inv) + '" title="' + esc(w.inv + ' · ' + w.title + (w.year ? ', ' + w.year : '')) + '"><span class="im">' + (f ? img(f, w.title) : '') + '</span>' +
        '<span class="av-no">' + esc(w.inv) + '</span><span class="av-t">' + esc(w.title) + '</span><span class="av-y">' + esc([w.year, w.medium].filter(Boolean).join(' · ')) + '</span></button>';
    }).join('') + '</div>';
    if (list.length > st.shown) h += '<button type="button" class="btn-line av-more" data-av="more">SHOW MORE</button>';
    return h;
  }

  /* documents = record documents + public project items (programmes, press, video, photographs) */
  function docs() {
    var out = rec.documents.map(function (d) { return { id: d.id, date: d.date, kind: d.kind, title: d.title, by: d.by, note: d.note, img: d.img ? { a: d.img } : null, n: d.img ? 1 : 0, l: d.l || [] }; });
    data.projects.forEach(function (p) {
      (p.items || []).forEach(function (it) {
        var k = ITEM_KIND[it.kind]; if (!k || k === 'Note' || k === 'Prototype') return;
        out.push({ id: it.no, date: it.date, kind: k, title: it.title, note: p.title, img: it.images && it.images[0], n: (it.images || []).length, l: [p.pid] });
      });
    });
    out.sort(function (a, b) { return String(a.date).localeCompare(String(b.date)) || a.id.localeCompare(b.id); });
    return out;
  }
  function documents() {
    var all = docs(), kinds = [], q = st.q.trim().toLowerCase();
    all.forEach(function (d) { if (kinds.indexOf(d.kind) < 0) kinds.push(d.kind); }); kinds.sort();
    var list = all.filter(function (d) {
      if (st.dkind && d.kind !== st.dkind) return false;
      if (q && [d.id, d.date, d.kind, d.title, d.by, d.note].join(' ').toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var h = '<div class="av-bar"><input type="search" data-av-q placeholder="Search documents, press, photographs…" aria-label="Search documents and media" value="' + esc(st.q) + '"></div>' +
      '<div class="av-chips" role="group" aria-label="Kind">' + [''].concat(kinds).map(function (k) { return '<button type="button" data-av="dkind:' + esc(k) + '" aria-pressed="' + (st.dkind === k) + '">' + esc(k || 'All') + '</button>'; }).join('') + '</div>' +
      '<div class="av-count">' + list.length + (list.length === 1 ? ' record' : ' records') + '</div>';
    if (!list.length) return h + '<div class="av-empty">Nothing matches.</div>';
    return h + '<div class="av-grid">' + list.map(function (d) {
      return '<button type="button" class="av-card av-doc' + (st.flash === d.id ? ' flash' : '') + '" id="rec-' + esc(d.id) + '" data-av="doc:' + esc(d.id) + '" title="' + esc(d.id + ' · ' + d.title) + '"><span class="im"' + (d.img ? '' : ' style="padding:0"') + '>' +
        (d.img ? img(d.img, d.title) : '<span class="av-paper"><span class="k">' + esc(d.kind) + '</span><span class="tt">' + esc(d.title) + '</span><span class="r">Scan coming soon</span></span>') + '</span>' +
        '<span class="av-no">' + esc(d.id) + '</span><span class="av-t">' + esc(d.title) + '</span><span class="av-y">' + esc([ym(d.date), d.kind, d.n > 1 ? d.n + ' images' : ''].filter(Boolean).join(' · ')) + '</span></button>';
    }).join('') + '</div>';
  }

  function projects() {
    return '<div class="av-pgrid">' + data.projects.map(function (p) {
      return '<button type="button" class="av-pcard" data-av="proj:' + esc(p.pid) + '"><span class="im">' + (p.cover ? img({ id: p.cover }, p.title, true) : '') + '</span><span class="b">' +
        '<span class="av-no">' + esc(p.pid + ' · ' + [ym(p.start).replace(/^\d+ /, ''), ym(p.end).replace(/^\d+ /, '')].filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(' – ')) + '</span>' +
        '<span class="t">' + esc(p.title) + '</span><span class="s">' + esc(p.subtitle || '') + '</span></span></button>';
    }).join('') + '</div>';
  }
  function project() {
    var p = data.projects.filter(function (x) { return x.pid === st.proj; })[0];
    if (!p) return projects();
    var h = '<div class="av-proj"><button type="button" class="btn-line av-back" data-av="proj:">← ALL PROJECTS</button>' +
      '<div class="av-no">' + esc(p.pid) + '</div><h4>' + esc(p.title) + '</h4>' + (p.subtitle ? '<p class="sub">' + esc(p.subtitle) + '</p>' : '') +
      '<dl class="av-facts">' + [['Status', p.status], ['Type', p.type], ['Dates', [ym(p.start), ym(p.end)].filter(function (v, i, a) { return v && a.indexOf(v) === i; }).join(' – ')], ['With', p.partners], ['Role', p.role]].filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' +
      (p.summary ? '<p class="av-sum">' + esc(p.summary) + '</p>' : '');
    var stages = {};
    (p.items || []).forEach(function (it) { (stages[it.stage] = stages[it.stage] || []).push(it); });
    Object.keys(stages).sort().forEach(function (s) {
      h += '<div class="av-stage"><div class="sh">' + ('0' + s).slice(-2) + ' · ' + esc(data.stages[s - 1] || '') + '</div><div class="av-tiles">' + stages[s].map(function (it) {
        var f = it.images && it.images[0];
        return '<button type="button" class="av-tile' + (it.key ? ' key' : '') + '" data-av="item:' + esc(it.no) + '"><span class="im">' + (f ? img(f, it.title) : esc(it.kind || '')) + (it.images && it.images.length > 1 ? '<span class="n">' + it.images.length + '</span>' : '') + '</span>' +
          '<span class="tt">' + esc(it.title) + '</span><span class="d">' + esc([ym(it.date), it.kind].filter(Boolean).join(' · ')) + '</span></button>';
      }).join('') + '</div></div>';
    });
    var rel = backLinks(p.pid);
    rec.documents.forEach(function (d) { if ((d.l || []).indexOf(p.pid) >= 0) rel.push(d.id); });
    rec.chronology.forEach(function (e) { if ((e.l || []).indexOf(p.pid) >= 0) (e.l || []).forEach(function (l) { if (typeof l === 'string' && /^BK-/.test(l) && rel.indexOf(l) < 0) rel.push(l); }); });
    if (rel.length) h += '<div class="av-also"><div class="sh">In the record</div>' + links(rel) + '</div>';
    return h + '</div>';
  }

  /* ---------- full-screen viewer (works on every page) ----------
     The same viewer as the archive app: Framed · Detail · Certificate · Info.
     Works show all four; Artworks cards without a public record show Framed and Detail; documents show as before.
     Only public fields reach this page (tools/publish_archive.py): never notes, owners, locations or prices. */
  var MODES = [['framed', 'Framed'], ['detail', 'Detail'], ['cert', 'Certificate'], ['info', 'Info']];
  var PLAIN = { 'in situ': 1, back: 1, signature: 1, document: 1 };
  function openViewer(seq, i) {
    if (viewer) closeViewer(true);
    viewer = { seq: seq, i: i || 0, mode: 'framed', navReturn: !!(BK.nav && BK.nav.consumeIntent()) };
    var v = document.createElement('div'); v.className = 'av-v'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true');
    R.appendChild(v); viewer.el = v; document.documentElement.style.overflow = 'hidden';
    drawViewer();
    if (BK.nav) BK.nav.update();
    v.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (a) { closeViewer(true); return; }   /* the site's link router takes it from here */
      var b = e.target.closest('[data-v]'); if (!b) return;
      var k = b.getAttribute('data-v');
      if (k === 'close') closeViewer(); else if (k === 'prev') step(-1); else if (k === 'next') step(1);
      else if (k === 'detail') openDetail();
      else if (/^m:/.test(k)) setMode(k.slice(2));
      else goTo(+k);
    });
    var x0 = null;
    v.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    v.addEventListener('touchend', function (e) { if (x0 == null || viewer.mode !== 'framed') return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
    var f = v.querySelector('[data-v=close]'); if (f) try { f.focus({ preventScroll: true }); } catch (e) {}
  }
  function modesFor(c) { return c.work ? MODES : c.im ? MODES.slice(0, 2) : []; }
  function setMode(m) { if (m === 'detail') { openDetail(); return; } viewer.mode = m; drawViewer(); }
  function pubWork(w) {   /* the public record, shaped for the certificate */
    var c = String(w.coa || '').split('|');
    return { inv: w.inv, title: w.title, year: w.year, medium: w.medium, size: w.size, edition: w.edition, place: w.place, signature: w.signature, coa: { no: c[0] || 'COA-' + w.inv + '-1', date: c[1] || '' } };
  }
  function drawViewer() {
    var s = viewer.seq, c = s[viewer.i], ms = modesFor(c);
    if (ms.map(function (m) { return m[0]; }).indexOf(viewer.mode) < 0) viewer.mode = 'framed';
    var mode = viewer.mode, w = c.work, inArchive = visible() && c.hash && !/^PR-/.test(c.hash);
    var same = w ? s.map(function (x, j) { return x.work === w ? j : -1; }).filter(function (j) { return j >= 0; }) : [];
    var multi = s.length > 1;
    viewer.el.className = 'av-v' + (mode === 'cert' ? ' cert' : mode === 'info' ? ' info' : '');
    var main;
    if (mode === 'cert') main = '<div class="vcert"><div class="vcert-box"></div></div>';
    else if (mode === 'info') main = '<div class="vinfo">' + infoHtml(w) + '</div>';
    else if (c.im) main = '<img alt="' + esc(c.title) + '" src="' + src(c.im, true) + '" data-v="detail"' + (c.im.kind && PLAIN[c.im.kind] ? ' class="plain"' : '') + '>';
    else main = '<div class="av-paper"><span class="k">' + esc(c.kind || 'Record') + ' · ' + esc(c.no) + '</span><span class="tt">' + esc(c.title) + '</span>' + (c.meta ? '<span class="nt">' + esc(c.meta) + '</span>' : '') +
      '<span class="nt">A scan of the original is coming soon.</span></div>';
    var meta = mode === 'cert' ? (function () { var p = pubWork(w); return ['Certificate · preview', 'Nº ' + p.coa.no, p.coa.date ? 'issued ' + fmtIssue(p.coa.date) : '', w.medium, w.size].filter(Boolean).join(' · '); })() : c.meta;
    viewer.el.innerHTML = '<div class="vin"><div class="vtop"><span class="pos">' + [esc(c.no || ''), multi && mode === 'framed' ? (viewer.i + 1) + ' / ' + s.length : ''].filter(Boolean).join(' &nbsp;·&nbsp; ') + '</span>' +
      (ms.length ? '<div class="vtabs" role="tablist">' + ms.map(function (m) { return '<button type="button" role="tab" data-v="m:' + m[0] + '" aria-selected="' + (m[0] === mode) + '">' + m[1] + '</button>'; }).join('') + '</div>' : '') +
      (c.enquire ? '<a class="vbtn gold" href="mailto:studio@baaskaraa.com?subject=' + encodeURIComponent('[Enquiry] ' + (c.inv ? c.inv + ' · ' : '') + c.title) + '">Enquire</a>' : '') +
      (c.hash && !inArchive && !w ? '<a class="vbtn" href="#' + esc(c.home || c.hash) + '">' + (c.home && /^PR-/.test(c.home) ? 'See the project' : 'Open in the archive') + '</a>' : '') +
      '<button type="button" class="vbtn" data-v="close" aria-label="' + (viewer.navReturn ? 'Back to where I left' : 'Close viewer') + '">' + (viewer.navReturn ? '← Back' : '✕ Close') + '</button></div>' +
      '<div class="vmain">' + main + '</div>' +
      (same.length > 1 && mode === 'framed' ? '<div class="vstrip">' + same.map(function (j) { return '<button type="button" data-v="' + j + '" class="' + (j === viewer.i ? 'on' : '') + '" aria-label="Image ' + (same.indexOf(j) + 1) + '"><img alt="" loading="lazy" src="' + src(s[j].im) + '"></button>'; }).join('') + '</div>' : '') +
      '<div class="vcap"><span class="t">' + esc(c.title) + '</span>' + (meta ? '<span class="m">' + esc(meta) + '</span>' : '') + (mode === 'framed' && c.links && c.links.length ? links(c.links) : '') + '</div></div>' +
      (multi ? '<button type="button" class="varr l" data-v="prev" aria-label="Previous">‹</button><button type="button" class="varr r" data-v="next" aria-label="Next">›</button>' : '');
    if (mode === 'cert') drawCert(w);
    if (c.hash) try { history.replaceState(null, '', location.pathname + location.search + '#' + c.hash); } catch (e) {}
  }
  function infoHtml(w) {
    var rows = [['Series', w.series], ['Place of creation', w.place], ['Signature and inscriptions', w.signature], ['Collection', w.status], ['Provenance', w.provenance],
      ['Awards', w.awards], ['Exhibitions', w.exhibitions], ['Literature', w.literature], ['Catalogue number', w.inv]].filter(function (r) { return r[1]; });
    return '<div class="ip"><div class="ip-inv">' + esc(w.inv) + '</div><div class="ip-t">' + esc(w.title || 'Untitled') + (w.year ? '<span>, ' + esc(w.year) + '</span>' : '') + '</div>' +
      '<div class="ip-m">' + esc([w.medium, w.size, w.edition].filter(Boolean).join(' · ')) + '</div><div class="ip-rule"></div>' +
      (w.story ? '<div class="ip-story">' + esc(w.story) + '</div>' : '<div class="ip-none">The story of this work is still being written.</div>') +
      '<dl>' + rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl></div>';
  }
  function drawCert(w) {
    var box = viewer.el.querySelector('.vcert-box'); if (!box) return;
    var ims = w.images || [], f = ims.filter(function (x) { return x.kind === 'front'; })[0] || ims[0], pg = ims.filter(function (x) { return x.kind === 'page'; });
    var srcs = pg.length ? (f ? [f] : []).concat(pg).map(function (x) { return src(x, true); }) : (f ? src(f, true) : '');
    box.innerHTML = coaHtml(pubWork(w), srcs);
    fitCert();
    Array.prototype.forEach.call(box.querySelectorAll('.pic img'), function (im) { if (!im.complete) im.addEventListener('load', fitCert); });
  }
  function fitCert() {
    if (!viewer || viewer.mode !== 'cert') return;
    var c = viewer.el.querySelector('.vcert-box .coa'), m = viewer.el.querySelector('.vmain'); if (!c || !m) return;
    coaShrink(c);
    var cs = getComputedStyle(m), px = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight), py = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    c.style.zoom = Math.max(.2, Math.min((m.clientWidth - px - 62) / 794, (m.clientHeight - py - 62) / 1119, 1.2)).toFixed(3);
  }
  function step(d) { if (!viewer) return; viewer.i = (viewer.i + d + viewer.seq.length) % viewer.seq.length; drawViewer(); }
  function goTo(i) { viewer.i = i; drawViewer(); }
  function closeViewer(keepHash) {
    if (!viewer) return; var navReturn = viewer.navReturn; closeDetail(); viewer.el.remove(); viewer = null; document.documentElement.style.overflow = '';
    if (!keepHash && navReturn && BK.nav && BK.nav.back()) return;
    if (!keepHash) try { if (/^#(BK|PR|DOC)-/.test(location.hash)) history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
    if (BK.nav) BK.nav.update();
  }
  window.addEventListener('resize', function () { if (viewer && viewer.mode === 'cert') fitCert(); if (dz.el) dzFit(); });
  document.addEventListener('keydown', function (e) {
    if (viewer && e.key === 'Tab') {
      var modal=dz.el||viewer.el;
      var controls=Array.from(modal.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(function(n){return n.getClientRects().length;});
      if(controls.length){
        var active=R.activeElement||document.activeElement,first=controls[0],last=controls[controls.length-1];
        if(e.shiftKey&&(active===first||!modal.contains(active))){e.preventDefault();last.focus();}
        else if(!e.shiftKey&&(active===last||!modal.contains(active))){e.preventDefault();first.focus();}
      }else e.preventDefault();
      return;
    }
    if (dz.el) { if (e.key === 'Escape') closeDetail(); else if (e.key === 'ArrowLeft') dzGo(-1); else if (e.key === 'ArrowRight') dzGo(1); else if (e.key === '+' || e.key === '=') dzZoom(1.5, innerWidth / 2, innerHeight / 2); else if (e.key === '-') dzZoom(1 / 1.5, innerWidth / 2, innerHeight / 2); return; }
    if (!viewer) return; if (e.key === 'Escape') closeViewer(); else if (viewer.mode === 'framed' && e.key === 'ArrowLeft') step(-1); else if (viewer.mode === 'framed' && e.key === 'ArrowRight') step(1);
  });

  /* detail: full screen, drag to move, scroll / pinch / buttons to zoom */
  var dz = { el: null, s: 1, x: 0, y: 0, fit: 1, max: 2, nw: 0, nh: 0, list: [], at: 0, ptrs: {}, n: 0, pinch: null };
  function openDetail() {
    if (!viewer) return;
    var s = viewer.seq, c = s[viewer.i];
    dz.list = c.work ? s.filter(function (x) { return x.work === c.work && x.im; }) : (c.im ? [c] : []);
    if (!dz.list.length) return;
    var firstDetail = -1; dz.list.forEach(function (x, k) { if (firstDetail < 0 && x.im.kind === 'detail') firstDetail = k; });
    var cur = dz.list.indexOf(c); dz.at = viewer.mode === 'framed' && cur >= 0 ? cur : (firstDetail >= 0 ? firstDetail : 0);
    var d = document.createElement('div'); d.className = 'av-d'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Detail');
    d.innerHTML = '<div class="stg"><img alt="" draggable="false"></div><div class="hint">Drag to move · scroll or pinch to zoom · double-click to look closer</div>' +
      '<button type="button" class="arr l" aria-label="Previous">‹</button><button type="button" class="arr r" aria-label="Next">›</button>' +
      '<div class="bar"><span class="n"></span><button type="button" data-z="out" aria-label="Zoom out">−</button><span class="z">1×</span><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="fit">Whole</button><button type="button" data-z="close">✕ Close</button></div>';
    R.appendChild(d); dz.el = d; dz.ptrs = {}; dz.n = 0;
    var stg = d.querySelector('.stg'), hint = d.querySelector('.hint');
    setTimeout(function () { hint.style.opacity = 0; }, 3200);
    stg.addEventListener('wheel', function (e) { e.preventDefault(); dzZoom(Math.exp(-e.deltaY * .0018), e.clientX, e.clientY); }, { passive: false });
    stg.addEventListener('pointerdown', function (e) { stg.setPointerCapture(e.pointerId); if (!dz.ptrs[e.pointerId]) dz.n++; dz.ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; stg.classList.add('drag'); dz.pinch = null; });
    stg.addEventListener('pointermove', function (e) {
      var p = dz.ptrs[e.pointerId]; if (!p) return;
      if (dz.n === 1) { dz.x += e.clientX - p.x; dz.y += e.clientY - p.y; dzApply(); }
      dz.ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (dz.n === 2) {
        var v = Object.keys(dz.ptrs).map(function (k) { return dz.ptrs[k]; }), a = v[0], b = v[1];
        var dd = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        if (dz.pinch) { dzZoom(dd / dz.pinch.d, mx, my); dz.x += mx - dz.pinch.mx; dz.y += my - dz.pinch.my; dzApply(); }
        dz.pinch = { d: dd, mx: mx, my: my };
      }
    });
    function up(e) { if (dz.ptrs[e.pointerId]) { delete dz.ptrs[e.pointerId]; dz.n--; } dz.pinch = null; if (!dz.n) stg.classList.remove('drag'); }
    stg.addEventListener('pointerup', up); stg.addEventListener('pointercancel', up);
    stg.addEventListener('dblclick', function (e) { if (dz.s > dz.fit * 1.05) dzFit(); else dzZoom(Math.min(dz.max, dz.fit * 3) / dz.s, e.clientX, e.clientY); });
    d.querySelector('.arr.l').addEventListener('click', function () { dzGo(-1); });
    d.querySelector('.arr.r').addEventListener('click', function () { dzGo(1); });
    d.querySelector('.bar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-z]'); if (!b) return; var z = b.getAttribute('data-z');
      if (z === 'in') dzZoom(1.5, innerWidth / 2, innerHeight / 2); else if (z === 'out') dzZoom(1 / 1.5, innerWidth / 2, innerHeight / 2); else if (z === 'fit') dzFit(); else closeDetail();
    });
    dzLoad();
  }
  function closeDetail() { if (dz.el) { dz.el.remove(); dz.el = null; } }
  function dzLoad() {
    var c = dz.list[dz.at], img = dz.el.querySelector('.stg img');
    dz.el.querySelector('.n').textContent = dz.list.length > 1 ? (dz.at + 1) + ' / ' + dz.list.length : '';
    dz.el.querySelector('.arr.l').hidden = dz.el.querySelector('.arr.r').hidden = dz.list.length < 2;
    img.style.visibility = 'hidden';
    img.onload = function () { dz.nw = img.naturalWidth; dz.nh = img.naturalHeight; img.style.width = dz.nw + 'px'; img.style.height = dz.nh + 'px'; dzFit(); img.style.visibility = ''; };
    img.src = src(c.im, true);
  }
  function dzFit() {
    if (!dz.el || !dz.nw) return; var W = innerWidth, H = innerHeight;
    dz.fit = Math.min(W / dz.nw, H / dz.nh); dz.max = Math.max(dz.fit * 1.5, 2);
    dz.s = dz.fit; dz.x = (W - dz.nw * dz.s) / 2; dz.y = (H - dz.nh * dz.s) / 2; dzApply();
  }
  function dzApply() {
    if (!dz.el) return; var W = innerWidth, H = innerHeight, w = dz.nw * dz.s, h = dz.nh * dz.s;
    dz.x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, dz.x));
    dz.y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, dz.y));
    dz.el.querySelector('.stg img').style.transform = 'translate(' + dz.x + 'px,' + dz.y + 'px) scale(' + dz.s + ')';
    var r = dz.s / dz.fit; dz.el.querySelector('.z').textContent = (r < 9.95 ? r.toFixed(1).replace(/\.0$/, '') : Math.round(r)) + '×';
  }
  function dzZoom(f, cx, cy) {
    var ns = Math.min(dz.max, Math.max(dz.fit, dz.s * f)); if (ns === dz.s) return;
    dz.x = cx - (cx - dz.x) * (ns / dz.s); dz.y = cy - (cy - dz.y) * (ns / dz.s); dz.s = ns; dzApply();
  }
  function dzGo(d) { var n = dz.list.length; if (n < 2) return; dz.at = (dz.at + d + n) % n; dzLoad(); }

  /* the certificate: the archive app's own code, unchanged (tools/archive app, 2 Nov 2026) */
  function sizeStr(w) { return w.size || ''; }
var MARK = "M42,41 L42.0,389.0 L42.6,396.3 L43.5,403.5 L44.7,410.7 L46.1,417.8 L47.8,424.8 L49.8,431.7 L52.1,438.6 L54.6,445.3 L57.3,451.9 L60.3,458.3 L63.6,464.7 L67.1,470.9 L70.8,476.9 L74.7,482.8 L78.9,488.4 L83.3,494.0 L87.8,499.3 L92.6,504.4 L97.5,509.3 L102.6,514.0 L107.9,518.5 L113.4,522.8 L118.9,526.9 L124.7,530.7 L130.5,534.3 L136.5,537.6 L142.6,540.7 L148.8,543.5 L155.1,546.1 L161.4,548.5 L167.9,550.6 L174.3,552.4 L180.9,554.0 L187.4,555.3 L194.1,556.3 L200.7,557.1 L207.3,557.6 L213.9,557.9 L220.5,557.9 L227.1,557.6 L233.7,557.1 L240.2,556.4 L246.7,555.3 L253.1,554.1 L259.4,552.6 L265.6,550.8 L271.8,548.8 L277.8,546.6 L283.8,544.2 L289.6,541.5 L295.3,538.6 L300.9,535.5 L306.3,532.2 L311.6,528.7 L316.7,525.0 L321.7,521.1 L326.5,517.0 L331.1,512.8 L335.5,508.3 L339.8,503.8 L343.8,499.1 L347.7,494.2 L351.3,489.2 L354.8,484.1 L358.0,478.9 L361.0,473.6 L363.8,468.1 L366.4,462.6 L368.7,457.0 L370.8,451.3 L372.7,445.6 L374.4,439.8 L375.8,434.0 L377.0,428.1 L378.0,422.2 L378.7,416.3 L379.2,410.4 L379.4,404.5 L379.5,398.6 L379.3,392.8 L378.8,386.9 L378.2,381.1 L377.3,375.4 L376.2,369.7 L374.9,364.1 L373.3,358.5 L371.6,353.0 L369.6,347.6 L367.5,342.4 L365.1,337.2 L362.6,332.1 L359.8,327.2 L356.9,322.3 L353.8,317.6 L350.5,313.1 L347.1,308.7 L343.5,304.4 L339.8,300.3 L335.9,296.4 L331.9,292.6 L327.7,289.1 L323.4,285.6 L319.0,282.4 L314.5,279.4 L309.9,276.5 L305.2,273.8 L300.4,271.4 L295.6,269.1 L290.6,267.0 L285.6,265.1 L280.6,263.5 L275.5,262.0 L270.4,260.7 L265.2,259.7 L260.1,258.8 L254.9,258.2 L249.7,257.7 L244.5,257.5 L239.4,257.5 L234.2,257.6 L229.1,258.0 L224.0,258.6 L219.0,259.4 L214.0,260.3 L209.1,261.5 L204.2,262.8 L199.4,264.3 L194.7,266.0 L190.1,267.9 L185.5,270.0 L181.1,272.2 L176.8,274.6 L172.6,277.1 L168.5,279.8 L164.5,282.7 L160.7,285.7 L157.0,288.8 L153.4,292.0 L150.0,295.4 L146.8,298.9 L143.6,302.5 L140.7,306.2 L137.9,310.1 L135.2,314.0 L132.8,318.0 L130.4,322.0 L128.3,326.2 L126.3,330.4 L124.5,334.7 L122.9,339.0 L121.5,343.3 L120.2,347.7 L119.1,352.2 L118.2,356.6 L117.5,361.1 L117.0,365.5 L116.6,370.0 L116.4,374.5 L116.4,378.9 L116.5,383.3 L116.9,387.7 L117.4,392.1 L118.0,396.4 L118.9,400.7 L119.9,404.9 L121.0,409.1 L122.4,413.2 L123.8,417.2 L125.4,421.1 L127.2,425.0 L129.1,428.8 L131.2,432.5 L133.4,436.0 L135.7,439.5 L138.1,442.9 L140.7,446.2 L143.4,449.3 L146.1,452.3 L149.0,455.2 L152.0,458.0 L155.1,460.6 L158.3,463.1 L161.5,465.5 L164.8,467.7 L168.2,469.8 L171.7,471.7 L175.2,473.5 L178.8,475.1 L182.4,476.6 L186.0,478.0 L189.7,479.1 L193.4,480.2 L197.1,481.1 L200.9,481.8 L204.6,482.4 L208.4,482.8 L212.2,483.1 L215.9,483.2 L219.6,483.2 L223.3,483.1 L227.0,482.8 L230.7,482.3 L234.3,481.7 L237.8,481.0 L241.3,480.1 L244.8,479.1 L248.2,478.0 L251.5,476.7 L254.8,475.4 L258.0,473.9 L261.1,472.2 L264.2,470.5 L267.1,468.7 L270.0,466.7 L272.7,464.7 L275.4,462.5 L278.0,460.3 L280.4,458.0 L282.8,455.6 L285.0,453.1 L287.2,450.5 L289.2,447.9 L291.1,445.2 L292.9,442.4 L294.5,439.6 L296.1,436.8 L297.5,433.9 L298.8,431.0 L300.0,428.0 L301.0,425.0 L301.9,422.0 L302.7,419.0 L303.4,415.9 L304.0,412.9 L304.4,409.8 L304.7,406.8 L304.9,403.7 L304.9,400.7 L304.9,397.7 L304.7,394.7 L304.4,391.7 L304.0,388.8 L303.4,385.9 L302.8,383.1 L302.1,380.3 L301.2,377.5 L300.2,374.8 L299.2,372.2 L298.0,369.6 L296.8,367.1 L295.4,364.6 L294.0,362.2 L292.5,359.9 L290.9,357.7 L289.2,355.5 L287.5,353.5 L285.7,351.5 L283.8,349.6 L281.8,347.8 L279.8,346.1 L277.8,344.4 L275.7,342.9 L273.5,341.5 L271.3,340.1 L269.1,338.9 L266.9,337.8 L264.6,336.7 L262.3,335.8 L259.9,334.9 L257.6,334.2 L255.3,333.6 L252.9,333.0 L250.5,332.6 L248.2,332.2 L245.8,332.0 L243.5,331.8 L241.1,331.8 L238.8,331.8 L236.5,331.9 L234.3,332.2 L232.0,332.5 L229.8,332.9 L227.6,333.4 L225.5,333.9 L223.4,334.6 L221.4,335.3 L219.4,336.1 L217.4,337.0 L215.5,337.9 L213.7,339.0 L211.9,340.0 L210.2,341.2 L208.5,342.4 L206.9,343.7 L205.4,345.0 L203.9,346.3 L202.6,347.7 L201.2,349.2 L200.0,350.7 L198.8,352.2 L197.7,353.8 L196.7,355.4 L195.7,357.0 L194.9,358.6 L194.1,360.3 L193.3,361.9 L192.7,363.6 L192.1,365.3 L191.6,367.0 L191.2,368.7 L190.9,370.4 L190.6,372.1 L190.4,373.8 L190.3,375.5 L190.2,377.1 L190.3,378.8 L190.3,380.4 L190.5,382.0 L190.7,383.6 L191.0,385.1 L191.3,386.7 L191.7,388.2 L192.2,389.6 L192.7,391.0 L193.3,392.4 L193.9,393.7 L194.6,395.0 L195.3,396.3 L196.1,397.5 L196.9,398.6 L197.7,399.7 L198.6,400.8 L199.5,401.8 L200.4,402.7 L201.4,403.6 L202.4,404.5 L203.4,405.3 L204.4,406.0 L205.5,406.7 L206.6,407.3 L207.6,407.9 L208.7,408.4 L209.8,408.8 L210.9,409.2 L212.0,409.6 L213.1,409.8 L214.2,410.1 L215.3,410.3 L216.4,410.4 L217.4,410.5 L218.5,410.5 L219.5,410.5 L220.6,410.4 L221.6,410.3 L222.5,410.1 L223.5,409.9 L224.4,409.7 L225.3,409.4 L226.2,409.1 L227.0,408.7 L227.8,408.3 L228.6,407.9 L229.3,407.5 L230.0,407.0 L230.7,406.5 L231.3,405.9 L231.9,405.4 L232.4,404.8 L232.9,404.2 L233.4,403.6 L233.8,403.0 L234.2,402.4 L234.5,401.8 L234.8,401.1 L235.1,400.5 L235.3,399.8 L235.5,399.2 L235.6,398.6 L235.7,397.9 L235.8,397.3 L235.8,396.7 L235.8,396.1 L235.7,395.5 L235.6,394.9 L235.5,394.4 L235.3,393.8 L235.1,393.3 L234.9,392.8 L234.7,392.3 L234.4,391.9 L234.1,391.5 L233.8,391.1 L233.4,390.7 L233.0,390.4 L232.6,390.1 L232.2,389.9 L231.8,389.6 L231.4,389.4 L230.9,389.3 L230.5,389.2";
var SEAL_SVG='<svg viewBox="0 0 600 600" aria-label="baaskaraa seal"><defs><filter id="coaInk" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="4" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="9"/></filter></defs><g filter="url(#coaInk)"><circle cx="300" cy="300" r="290" fill="#B3261E"/><g transform="translate(131,60) scale(0.8)"><path d="M42,41 L42.0,389.0 L42.6,396.3 L43.5,403.5 L44.7,410.7 L46.1,417.8 L47.8,424.8 L49.8,431.7 L52.1,438.6 L54.6,445.3 L57.3,451.9 L60.3,458.3 L63.6,464.7 L67.1,470.9 L70.8,476.9 L74.7,482.8 L78.9,488.4 L83.3,494.0 L87.8,499.3 L92.6,504.4 L97.5,509.3 L102.6,514.0 L107.9,518.5 L113.4,522.8 L118.9,526.9 L124.7,530.7 L130.5,534.3 L136.5,537.6 L142.6,540.7 L148.8,543.5 L155.1,546.1 L161.4,548.5 L167.9,550.6 L174.3,552.4 L180.9,554.0 L187.4,555.3 L194.1,556.3 L200.7,557.1 L207.3,557.6 L213.9,557.9 L220.5,557.9 L227.1,557.6 L233.7,557.1 L240.2,556.4 L246.7,555.3 L253.1,554.1 L259.4,552.6 L265.6,550.8 L271.8,548.8 L277.8,546.6 L283.8,544.2 L289.6,541.5 L295.3,538.6 L300.9,535.5 L306.3,532.2 L311.6,528.7 L316.7,525.0 L321.7,521.1 L326.5,517.0 L331.1,512.8 L335.5,508.3 L339.8,503.8 L343.8,499.1 L347.7,494.2 L351.3,489.2 L354.8,484.1 L358.0,478.9 L361.0,473.6 L363.8,468.1 L366.4,462.6 L368.7,457.0 L370.8,451.3 L372.7,445.6 L374.4,439.8 L375.8,434.0 L377.0,428.1 L378.0,422.2 L378.7,416.3 L379.2,410.4 L379.4,404.5 L379.5,398.6 L379.3,392.8 L378.8,386.9 L378.2,381.1 L377.3,375.4 L376.2,369.7 L374.9,364.1 L373.3,358.5 L371.6,353.0 L369.6,347.6 L367.5,342.4 L365.1,337.2 L362.6,332.1 L359.8,327.2 L356.9,322.3 L353.8,317.6 L350.5,313.1 L347.1,308.7 L343.5,304.4 L339.8,300.3 L335.9,296.4 L331.9,292.6 L327.7,289.1 L323.4,285.6 L319.0,282.4 L314.5,279.4 L309.9,276.5 L305.2,273.8 L300.4,271.4 L295.6,269.1 L290.6,267.0 L285.6,265.1 L280.6,263.5 L275.5,262.0 L270.4,260.7 L265.2,259.7 L260.1,258.8 L254.9,258.2 L249.7,257.7 L244.5,257.5 L239.4,257.5 L234.2,257.6 L229.1,258.0 L224.0,258.6 L219.0,259.4 L214.0,260.3 L209.1,261.5 L204.2,262.8 L199.4,264.3 L194.7,266.0 L190.1,267.9 L185.5,270.0 L181.1,272.2 L176.8,274.6 L172.6,277.1 L168.5,279.8 L164.5,282.7 L160.7,285.7 L157.0,288.8 L153.4,292.0 L150.0,295.4 L146.8,298.9 L143.6,302.5 L140.7,306.2 L137.9,310.1 L135.2,314.0 L132.8,318.0 L130.4,322.0 L128.3,326.2 L126.3,330.4 L124.5,334.7 L122.9,339.0 L121.5,343.3 L120.2,347.7 L119.1,352.2 L118.2,356.6 L117.5,361.1 L117.0,365.5 L116.6,370.0 L116.4,374.5 L116.4,378.9 L116.5,383.3 L116.9,387.7 L117.4,392.1 L118.0,396.4 L118.9,400.7 L119.9,404.9 L121.0,409.1 L122.4,413.2 L123.8,417.2 L125.4,421.1 L127.2,425.0 L129.1,428.8 L131.2,432.5 L133.4,436.0 L135.7,439.5 L138.1,442.9 L140.7,446.2 L143.4,449.3 L146.1,452.3 L149.0,455.2 L152.0,458.0 L155.1,460.6 L158.3,463.1 L161.5,465.5 L164.8,467.7 L168.2,469.8 L171.7,471.7 L175.2,473.5 L178.8,475.1 L182.4,476.6 L186.0,478.0 L189.7,479.1 L193.4,480.2 L197.1,481.1 L200.9,481.8 L204.6,482.4 L208.4,482.8 L212.2,483.1 L215.9,483.2 L219.6,483.2 L223.3,483.1 L227.0,482.8 L230.7,482.3 L234.3,481.7 L237.8,481.0 L241.3,480.1 L244.8,479.1 L248.2,478.0 L251.5,476.7 L254.8,475.4 L258.0,473.9 L261.1,472.2 L264.2,470.5 L267.1,468.7 L270.0,466.7 L272.7,464.7 L275.4,462.5 L278.0,460.3 L280.4,458.0 L282.8,455.6 L285.0,453.1 L287.2,450.5 L289.2,447.9 L291.1,445.2 L292.9,442.4 L294.5,439.6 L296.1,436.8 L297.5,433.9 L298.8,431.0 L300.0,428.0 L301.0,425.0 L301.9,422.0 L302.7,419.0 L303.4,415.9 L304.0,412.9 L304.4,409.8 L304.7,406.8 L304.9,403.7 L304.9,400.7 L304.9,397.7 L304.7,394.7 L304.4,391.7 L304.0,388.8 L303.4,385.9 L302.8,383.1 L302.1,380.3 L301.2,377.5 L300.2,374.8 L299.2,372.2 L298.0,369.6 L296.8,367.1 L295.4,364.6 L294.0,362.2 L292.5,359.9 L290.9,357.7 L289.2,355.5 L287.5,353.5 L285.7,351.5 L283.8,349.6 L281.8,347.8 L279.8,346.1 L277.8,344.4 L275.7,342.9 L273.5,341.5 L271.3,340.1 L269.1,338.9 L266.9,337.8 L264.6,336.7 L262.3,335.8 L259.9,334.9 L257.6,334.2 L255.3,333.6 L252.9,333.0 L250.5,332.6 L248.2,332.2 L245.8,332.0 L243.5,331.8 L241.1,331.8 L238.8,331.8 L236.5,331.9 L234.3,332.2 L232.0,332.5 L229.8,332.9 L227.6,333.4 L225.5,333.9 L223.4,334.6 L221.4,335.3 L219.4,336.1 L217.4,337.0 L215.5,337.9 L213.7,339.0 L211.9,340.0 L210.2,341.2 L208.5,342.4 L206.9,343.7 L205.4,345.0 L203.9,346.3 L202.6,347.7 L201.2,349.2 L200.0,350.7 L198.8,352.2 L197.7,353.8 L196.7,355.4 L195.7,357.0 L194.9,358.6 L194.1,360.3 L193.3,361.9 L192.7,363.6 L192.1,365.3 L191.6,367.0 L191.2,368.7 L190.9,370.4 L190.6,372.1 L190.4,373.8 L190.3,375.5 L190.2,377.1 L190.3,378.8 L190.3,380.4 L190.5,382.0 L190.7,383.6 L191.0,385.1 L191.3,386.7 L191.7,388.2 L192.2,389.6 L192.7,391.0 L193.3,392.4 L193.9,393.7 L194.6,395.0 L195.3,396.3 L196.1,397.5 L196.9,398.6 L197.7,399.7 L198.6,400.8 L199.5,401.8 L200.4,402.7 L201.4,403.6 L202.4,404.5 L203.4,405.3 L204.4,406.0 L205.5,406.7 L206.6,407.3 L207.6,407.9 L208.7,408.4 L209.8,408.8 L210.9,409.2 L212.0,409.6 L213.1,409.8 L214.2,410.1 L215.3,410.3 L216.4,410.4 L217.4,410.5 L218.5,410.5 L219.5,410.5 L220.6,410.4 L221.6,410.3 L222.5,410.1 L223.5,409.9 L224.4,409.7 L225.3,409.4 L226.2,409.1 L227.0,408.7 L227.8,408.3 L228.6,407.9 L229.3,407.5 L230.0,407.0 L230.7,406.5 L231.3,405.9 L231.9,405.4 L232.4,404.8 L232.9,404.2 L233.4,403.6 L233.8,403.0 L234.2,402.4 L234.5,401.8 L234.8,401.1 L235.1,400.5 L235.3,399.8 L235.5,399.2 L235.6,398.6 L235.7,397.9 L235.8,397.3 L235.8,396.7 L235.8,396.1 L235.7,395.5 L235.6,394.9 L235.5,394.4 L235.3,393.8 L235.1,393.3 L234.9,392.8 L234.7,392.3 L234.4,391.9 L234.1,391.5 L233.8,391.1 L233.4,390.7 L233.0,390.4 L232.6,390.1 L232.2,389.9 L231.8,389.6 L231.4,389.4 L230.9,389.3 L230.5,389.2" fill="none" stroke="#F6EFE4" stroke-width="42" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>';
var GUILL='';
function guilloche(){
  if(GUILL)return GUILL;var cx=105,cy=148,out=[];
  [[64,9,22,.16],[58,11,19,.12],[50,7,15,.10]].forEach(([R,r,d,op])=>{
    let pts=[];var n=1400,T=2*Math.PI*r;
    for(let i=0;i<=n;i++){var t=T*i/n;var k=(R-r)/r;pts.push((cx+(R-r)*Math.cos(t)+d*Math.cos(k*t)).toFixed(2)+','+(cy+(R-r)*Math.sin(t)-d*Math.sin(k*t)).toFixed(2));}
    out.push('<path d="M'+pts.join('L')+'" fill="none" stroke="#B8963A" stroke-width=".12" opacity="'+op+'"/>');});
  return GUILL=out.join('');
}
function coaBg(){
  var micro=Array(60).fill('baaskaraa · certificate of authenticity · ').join('');
  return '<svg class="bg" viewBox="0 0 210 296" aria-hidden="true"><defs><path id="coaMicro" d="M12.2,12.2 H197.8 V283.8 H12.2 Z"/></defs>'
   +guilloche()
   +'<rect x="8" y="8" width="194" height="280" fill="none" stroke="#B8963A" stroke-width=".45"/>'
   +'<rect x="10.4" y="10.4" width="189.2" height="275.2" fill="none" stroke="#B8963A" stroke-width=".15"/>'
   +'<text font-size="1.05" letter-spacing=".12" fill="#B8963A" opacity=".85" font-family="Montserrat,Helvetica,sans-serif"><textPath href="#coaMicro">'+micro+'</textPath></text></svg>';
}
var COA_CONTACT='studio@baaskaraa.com';
function coaNo(w){return (w.coa&&w.coa.no)||('COA-'+w.inv+'-1');}
function fmtIssue(d){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(d||'');if(!m)return d||'';return (+m[3])+' '+['January','February','March','April','May','June','July','August','September','October','November','December'][+m[2]-1]+' '+m[1];}
function coaHtml(w,imgSrc,blank){
  var no=coaNo(w);var date=(w.coa&&w.coa.date)||new Date().toISOString().slice(0,10);
  var m=/^(.*)-(\d+)$/.exec(no);var issue=m?+m[2]:1;
  var rows=[['Medium',w.medium],['Dimensions',sizeStr(w)||'—'],['Edition',w.edition||'Unique work']]
    .concat(w.place?[['Place of creation',w.place]]:[]).concat([['Signature and inscriptions',w.signature||'—'],['Archive number',w.inv]])
    .concat(w.coa&&w.coa.holder?[['Issued to',w.coa.holder]]:[]);
  return '<div class="coa'+(blank?' blank':'')+'">'+coaBg()+'<div class="in">'
   +'<svg class="mk" viewBox="0 0 422 600" aria-hidden="true"><defs><linearGradient id="coaGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9C96A"/><stop offset=".55" stop-color="#C9A335"/><stop offset="1" stop-color="#9C7B25"/></linearGradient></defs><path d="'+MARK+'" fill="none" stroke="url(#coaGold)" stroke-width="34" stroke-linecap="round" stroke-linejoin="round"/></svg>'
   +'<div class="wm">baaskaraa</div>'
   +'<div class="ttl">Certificate of authenticity</div><div class="rule"></div>'
   +'<div class="no">Nº '+esc(no)+'</div>'+(issue>1?'<div class="rep">Replacement certificate · cancels '+esc(m[1]+'-'+(issue-1))+' and any earlier issue</div>':'')
   +(Array.isArray(imgSrc)&&imgSrc.length>1
     ?'<div class="pic pages">'+imgSrc.map((s,k)=>'<img alt="Page '+(k+1)+'" src="'+s+'" style="max-width:'+((146-(imgSrc.length-1)*2.5)/imgSrc.length).toFixed(1)+'mm">').join('')+'</div>'
     :'<div class="pic">'+((Array.isArray(imgSrc)?imgSrc[0]:imgSrc)?'<img alt="" src="'+(Array.isArray(imgSrc)?imgSrc[0]:imgSrc)+'">':'<span>IMAGE OF THE WORK</span>')+'</div>')
   +'<div class="wt">'+esc(w.title||'Untitled')+(w.year?'<span class="wy">, '+esc(w.year)+'</span>':'')+'</div>'
   +'<div class="by">baaskaraa (Kasinathan Baskar, b. 1974)</div>'
   +'<div class="facts">'+rows.map(r=>'<div class="k">'+esc(r[0])+'</div><div class="v">'+esc(r[1])+'</div>').join('')+'</div>'
   +'<div class="st">I, Kasinathan Baskar, working as baaskaraa, certify that the work described above is an original work created by my own hand, and that the information given here is true to the best of my knowledge.</div>'
   +'<div class="sign"><div class="sg"><div class="line"></div><div class="cap"><b>Kasinathan Baskar (baaskaraa)</b>Artist · Singapore · '+esc(fmtIssue(date))+'</div></div><div class="seal" title="Seal preview, until the carved seal is ready">'+SEAL_SVG+'</div></div>'
   +'<div class="fine">The artist retains copyright and all reproduction rights in the work. This certificate is recorded in the baaskaraa archive under '+esc(w.inv)+' and is valid only with the artist\'s original signature and seal. Verification: '+COA_CONTACT+'</div>'
   +'</div></div>';
}
function coaShrink(c){if(!c)return;var z=c.style.zoom;c.style.zoom=1;var i=c.querySelector('.in'),ims=[...c.querySelectorAll('.pic img')];var over=()=>{var r=i.getBoundingClientRect(),pb=parseFloat(getComputedStyle(i).paddingBottom)||0;return i.lastElementChild.getBoundingClientRect().bottom>r.bottom-pb+0.5;};if(i&&ims.length){let h=56;var set=()=>ims.forEach(im=>im.style.maxHeight=h+'mm');set();while(over()&&h>30){h-=2;set();}}c.style.zoom=z;}

  function workSeq(list, enquire) {
    var seq = [];
    list.forEach(function (w) { (w.images || []).forEach(function (im, k) { seq.push({ work: w, im: im, no: w.inv + (w.images.length > 1 ? ' · ' + (k + 1) + '/' + w.images.length : ''), title: w.title + (w.year ? ', ' + w.year : ''), meta: [w.medium, w.size, w.series].filter(Boolean).join(' · '), hash: w.inv, inv: w.inv, links: backLinks(w.inv), enquire: enquire && enquire[w.inv] }); }); });
    return seq;
  }
  /* Artworks cards: open in the same viewer. A card with a public record opens the full record; a card without one shows its own image. */
  function openCards(cards, i) {
    if (!data) { load(function () { openCards(cards, i); }); return; }
    var seq = [], start = 0;
    cards.forEach(function (c, k) {
      var w = c.inv ? data.works.filter(function (x) { return x.inv === c.inv; })[0] : null;
      var enq = /^(Enquire|Available)$/i.test(c.status || '');
      if (k === i) start = seq.length;
      if (w && (w.images || []).length) { var e = {}; e[w.inv] = enq; seq = seq.concat(workSeq([w], e)); }
      else if (c.src) seq.push({ im: { u: asset(c.src) }, no: c.inv || '', title: c.title + (c.year ? ', ' + c.year : ''), meta: [c.medium, c.status && !enq ? c.status : ''].filter(Boolean).join(' · '), enquire: enq });
    });
    if (seq.length) openViewer(seq, start);
  }

  function openWork(inv) {
    var inView = visible() && st.tab === 'catalogue';
    var seq = workSeq(inView && works().length ? works() : data.works), i = -1;
    for (var k = 0; k < seq.length; k++) if (seq[k].inv === inv) { i = k; break; }
    if (i < 0) { seq = workSeq(data.works); for (k = 0; k < seq.length; k++) if (seq[k].inv === inv) { i = k; break; } }
    if (i >= 0) { openViewer(seq, i); return true; }
    return false;
  }
  function docEntry(d) {
    var rel = (d.l || []).slice().concat(backLinks(d.id));
    return { im: d.img ? (typeof d.img === 'string' ? { a: d.img } : d.img) : null, no: d.id, kind: d.kind, title: d.title, meta: [ym(d.date), d.kind, d.by, d.note].filter(Boolean).join(' · '), hash: d.id, links: rel };
  }
  function openDoc(id) {
    var list = docs(), seq = [], i = 0;
    list.forEach(function (d) {
      if (/^PR-/.test(d.id)) {
        var r = find(d.id); var ims = (r && r.rec.images) || [];
        if (!ims.length) { if (d.id === id) i = seq.length; seq.push({ no: d.id, kind: d.kind, title: d.title, meta: d.note, hash: d.id, home: r.proj.pid, links: [r.proj.pid] }); return; }
        ims.forEach(function (im, k) { if (d.id === id && k === 0) i = seq.length; seq.push({ im: im, no: d.id + (ims.length > 1 ? ' · ' + (k + 1) + '/' + ims.length : ''), kind: d.kind, title: d.title, meta: [ym(d.date), d.kind, d.note].filter(Boolean).join(' · '), hash: d.id, home: r.proj.pid, links: [r.proj.pid] }); });
      } else { if (d.id === id) i = seq.length; seq.push(docEntry(find(d.id).rec)); }
    });
    if (!seq.length) return false;
    openViewer(seq, i); return true;
  }
  function openItem(no) {
    var r = find(no); if (!r) return false;
    var p = r.proj, seq = [], i = 0;
    (p.items || []).forEach(function (it) { (it.images || []).forEach(function (im, k) { if (it.no === no && k === 0) i = seq.length; seq.push({ im: im, no: it.no, title: it.title, meta: [ym(it.date), it.kind].filter(Boolean).join(' · '), hash: it.no, home: p.pid, links: [p.pid] }); }); });
    if (!seq.length) return false;
    openViewer(seq, i); return true;
  }

  /* ---------- routing ---------- */
  var RE_ID = /^(BK-\d{4}-\d{3}|PR-\d{4}-\d{2}(-\d{3})?|DOC-\d{4}-\d{2}|chronology(-\d{4})?|catalogue|projects|documents)$/;
  function handles(id) { return RE_ID.test(id); }
  function setTab(t) { if (st.tab !== t) { st.tab = t; st.q = ''; st.shown = 24; } if (t !== 'projects') st.proj = null; if (BK.onArchive) BK.onArchive(t); }
  function scrollTo(node) { if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  /* returns true when handled on this page; false = go to the Archive page with this address */
  function route(id) {
    if (!handles(id)) return false;
    if (!data) { if (!visible() && /^(chronology|catalogue|projects|documents|PR-\d{4}-\d{2}$)/.test(id)) return false; load(function () { route(id); }); return true; }
    var r = find(id), v = visible();
    if (/^BK-/.test(id)) { if (!r) return false; if (v) { setTab('catalogue'); st.flash = id; draw(); } return openWork(id); }
    if (/^DOC-/.test(id)) { if (!r) return false; if (v) { setTab('documents'); st.flash = id; draw(); } return openDoc(id); }
    if (/^PR-\d{4}-\d{2}-\d{3}$/.test(id)) {
      if (!r) return false;
      if (!v) return openItem(id);
      setTab('projects'); st.proj = r.proj.pid; draw(); scrollTo(el); return openItem(id);
    }
    if (!v) return false;
    if (/^PR-/.test(id)) { setTab('projects'); st.proj = r ? id : null; draw(); scrollTo(el); return true; }
    var m = /^chronology(?:-(\d{4}))?$/.exec(id);
    if (m) {
      setTab('chronology');
      if (m[1] && st.kind) st.kind = '';
      if (m[1]) st.q = '';
      draw();
      var y = m[1] ? +m[1] : 0, node = null;
      if (y) { var rows = el.querySelectorAll('.av-yr'); for (var i = 0; i < rows.length; i++) { if (+rows[i].getAttribute('data-y') <= y) node = rows[i]; } }
      scrollTo(node || el);
      try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) {}
      return true;
    }
    setTab(id); draw(); scrollTo(el);
    try { history.replaceState(null, '', location.pathname + location.search + '#' + id); } catch (e) {}
    return true;
  }

  /* ---------- events ---------- */
  function onClick(e) {
    var b = e.target.closest('[data-av]'); if (!b) return;
    var a = b.getAttribute('data-av'), k = a.indexOf(':'), cmd = k < 0 ? a : a.slice(0, k), arg = k < 0 ? '' : a.slice(k + 1);
    st.flash = '';
    if (cmd === 'tab') { setTab(arg); draw(); try { history.replaceState(null, '', location.pathname + location.search + '#' + arg); } catch (x) {} }
    else if (cmd === 'more') { st.shown += 24; draw(); }
    else if (cmd === 'work') openWork(arg);
    else if (cmd === 'doc') openDoc(arg);
    else if (cmd === 'kind') { st.kind = arg; draw(); }
    else if (cmd === 'dkind') { st.dkind = arg; draw(); }
    else if (cmd === 'proj') { st.proj = arg || null; draw(); scrollTo(el); try { history.replaceState(null, '', location.pathname + location.search + '#' + (arg || 'projects')); } catch (x) {} }
    else if (cmd === 'item') openItem(arg);
  }
  function onInput(e) {
    var t = e.target;
    if (t.hasAttribute('data-av-q')) { st.q = t.value; st.shown = 24; var pos = t.selectionStart; draw(); var n = el.querySelector('[data-av-q]'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } }
  }
  function onChange(e) { var f = e.target.getAttribute && e.target.getAttribute('data-av-f'); if (f) { st[f] = e.target.value; st.shown = 24; draw(); } }

  function mount(root) {
    R = root;
    if (!root.querySelector('style[data-av]')) { var s = document.createElement('style'); s.setAttribute('data-av', ''); s.textContent = CSS_AV; root.appendChild(s); }
    var host = root.getElementById ? root.getElementById('bk-archive-view') : null;
    if (!host || host === el) { if (!data) load(); return; }
    el = host;
    el.addEventListener('click', onClick); el.addEventListener('input', onInput); el.addEventListener('change', onChange);
    if (data) draw(); else load();
  }
  /* Navigation adapter: copy only display state, never private records or form contents. */
  function navSnapshot() {
    var state={}; ['tab','q','cat','dec','shown','proj','kind','dkind','flash'].forEach(function(k){state[k]=st[k];});
    if(!viewer)return {state:state,viewer:null};
    var c=viewer.seq[viewer.i], id=c.hash||c.inv||null;
    var ordinal=id?viewer.seq.slice(0,viewer.i).filter(function(x){return (x.hash||x.inv)===id;}).length:0;
    return {state:state,viewer:id?{id:id,ordinal:ordinal,mode:viewer.mode}:null};
  }
  function navContext(){
    var tab=(TABS.filter(function(x){return x[0]===st.tab;})[0]||[])[1]||'Chronology';
    var p=st.proj&&find(st.proj),c=viewer&&viewer.seq[viewer.i];
    return {tab:tab,project:p&&p.label||'',viewer:!!viewer,title:c&&c.title||''};
  }
  function navRestore(snapshot,done) {
    if(viewer)closeViewer(true);
    if(!snapshot){done();return;}
    var s=snapshot.state||{};
    var keys=['tab','q','cat','dec','shown','proj','kind','dkind','flash'];
    keys.forEach(function(k){if(Object.prototype.hasOwnProperty.call(s,k))st[k]=s[k];});
    if(!HEAD[st.tab])st.tab='chronology';
    if(BK.onArchive)BK.onArchive(st.tab);
    var completed=false,timer;
    function finish() {
      if(completed)return;completed=true;clearTimeout(timer);
      if(data){
        draw();
        var v=snapshot.viewer;
        if(v&&find(v.id)){
          var opener=/^BK-/.test(v.id)?openWork:/^DOC-/.test(v.id)?openDoc:/^PR-\d{4}-\d{2}-\d{3}$/.test(v.id)?openItem:null;
          if(opener&&opener(v.id)&&viewer){
            var found=[];viewer.seq.forEach(function(x,i){if((x.hash||x.inv)===v.id)found.push(i);});
            if(found.length)viewer.i=found[Math.min(v.ordinal||0,found.length-1)];
            if(['framed','cert','info'].indexOf(v.mode)>=0)viewer.mode=v.mode;
            viewer.navReturn=!!(BK.nav&&BK.nav.canBack());drawViewer();
          }
        }
      }
      done();
    }
    if(data)finish();else {timer=setTimeout(finish,8000);load(finish);}
  }
  return { mount: mount, load: load, route: route, handles: handles, works: function () { return data ? data.works : null; }, invFor: invFor, openCards: openCards, tab: function () { return st.tab; }, visible: visible, navSnapshot:navSnapshot, navContext:navContext, navRestore:navRestore };
})();
  /* hooks the archive view and the prototype use */
  BK.rerender = function () { schedule(); };
  BK.onArchive = function (t) { if (comp && comp.state.archTab !== t) comp.setState({ archTab: t }); };
  BK.inv = function (title, year) { return ARCHIVE.invFor(title, year); };
  BK.archWorks = function () { return ARCHIVE.works(); };
  BK.openCards = function (cards, i) { ARCHIVE.openCards(cards, i); };

  /* ---------- tiny component base (what the prototype's logic expects) ---------- */
  var comp, queued = false;
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p, cb) {
    if (typeof p === 'function') p = p(this.state, this.props);
    if (p) for (var k in p) this.state[k] = p[k];
    schedule(); if (cb) setTimeout(cb, 0);
  };
  function schedule() { if (queued) return; queued = true; (window.requestAnimationFrame || setTimeout)(function () { queued = false; render(); }); }

  var Component = (function (DCLogic, BK) { var NEXT_WORD = 'changeme'; // soft gate only (client-side, visible in source) — Baskar: replace with the real word before this is relied on
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { navGo: false, hLbl: '', intro: 'on', introDraw: false, markSeen: false, markRev: false, egIdx: { collect: 0, patron: 0, commission: 0, visit: 0 }, egPlay: { collect: true, patron: false, commission: false, visit: false }, egOpen: '', rcIdx: { artist: 0, india: 0, usa: 0, sg: 0 }, rcPlay: { artist: true, india: false, usa: false, sg: false }, awIdx: { art: 0, digital: 0, lit: 0 }, awPlay: { art: true, digital: false, lit: false }, awCh: '', awFilter: 'All', awOpen: -1, awLimit: 8, active: 'top', sub: '', archTab: 'chronology', joined: false, filter: 'All', open: -1, chapter: 'Art', record: false, story: false, limit: 8, slide: 0, teachers: false, nowMore: false, digiMore: false, litMore: false, menu: false, navHidden: false, heroPaused: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), heroMobile: !!(window.matchMedia && window.matchMedia('(max-width: 680px)').matches), heroPlaying: false, tick: 0, lineDone: false, lineMsg: 'Touch the paper and draw.', copied: false, nextUnlocked: false, nextErr: false, studyOpen: false, shareMsg: '', chapterPlaying: false };
    this.onScroll = this.onScroll.bind(this);
  }
  componentDidMount() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
    this.startSlides();
    this.startAw();
    this.runIntro();
    var me = this;
    this.tickTimer = setInterval(function () { me.setState({ tick: Date.now() }); }, 30000);
    setTimeout(function () { me.setupLine(); }, 0);
    this.setupHeroVideo();
  }
  componentWillUnmount() {
    window.removeEventListener('scroll', this.onScroll);
    if (this.slideTimer) clearInterval(this.slideTimer);
    if (this.tickTimer) clearInterval(this.tickTimer);
    if (this.awTimer) clearInterval(this.awTimer);
    (this.introTimers || []).forEach(clearTimeout);
    document.removeEventListener('visibilitychange', this.onHeroVis);
    if (this.heroMq && this.heroMq.removeEventListener && this.onHeroMq) this.heroMq.removeEventListener('change', this.onHeroMq);
  }
  startSlides() {
    var self = this;
    if (this.slideTimer) clearInterval(this.slideTimer);
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) this.slideTimer = setInterval(function () { self.setState({ slide: (self.state.slide + 1) % 7 }); }, 4000);
  }
  setupHeroVideo() {
    var self = this;
    this.heroMq = window.matchMedia && window.matchMedia('(max-width: 680px)');
    this.onHeroMq = function () { self.setState({ heroMobile: !!(self.heroMq && self.heroMq.matches), heroPlaying: false }); self.applyHeroPlayback(); };
    if (this.heroMq && this.heroMq.addEventListener) this.heroMq.addEventListener('change', this.onHeroMq);
    this.onHeroVis = function () { self.applyHeroPlayback(); };
    document.addEventListener('visibilitychange', this.onHeroVis);
    this.applyHeroPlayback();
  }
  applyHeroPlayback() {
    var v = BK.$('hero-motion');
    if (!v) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var el = BK.$('top'), inView = false;
    if (el && el.getClientRects().length) { var r = el.getBoundingClientRect(); inView = r.bottom > 0 && r.top < window.innerHeight; }
    if (this.state.heroPaused || reduce || document.hidden || !inView) { try { v.pause(); } catch (e) {} return; }
    try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  setupLine() {
    var self = this;
    var c = BK.$('oul-canvas');
    if (!c || c.dataset.ready) return;
    c.dataset.ready = '1';
    var dpr = window.devicePixelRatio || 1;
    var w = c.clientWidth || 560, h = Math.round(w * 0.75);
    c.width = w * dpr; c.height = h * dpr;
    var ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#1A1A1D';
    var down = false, started = false, ended = false, n = 0;
    function pos(e) { var r = c.getBoundingClientRect(); return [(e.clientX - r.left) * (w / r.width), (e.clientY - r.top) * (h / r.height)]; }
    c.addEventListener('pointerdown', function (e) { if (ended) { self.setState({ lineMsg: 'One line only. Start again to draw a new one.' }); return; } down = true; started = true; c.setPointerCapture(e.pointerId); var p = pos(e); ctx.beginPath(); ctx.moveTo(p[0], p[1]); self.setState({ lineMsg: 'Keep going. Don\u2019t lift.' }); });
    c.addEventListener('pointermove', function (e) { if (!down) return; var p = pos(e); n++; ctx.lineTo(p[0], p[1]); ctx.stroke(); ctx.beginPath(); ctx.moveTo(p[0], p[1]); });
    function end() { if (!down) return; down = false; ended = true; self.setState({ lineDone: true, lineMsg: n > 40 ? 'Your line is complete. Save it, share it.' : 'A short line. Every line counts. Save it, or start again.' }); }
    c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    this.lineCtx = { c: c, ctx: ctx, w: w, h: h, reset: function () { ctx.clearRect(0, 0, w, h); down = false; started = false; ended = false; n = 0; } };
  }
  lineImage() {
    var L = this.lineCtx; if (!L) return null;
    var o = document.createElement('canvas'); o.width = L.c.width; o.height = L.c.height;
    var x = o.getContext('2d'); x.fillStyle = '#F4F1E8'; x.fillRect(0, 0, o.width, o.height); x.drawImage(L.c, 0, 0);
    var d = window.devicePixelRatio || 1; x.fillStyle = '#8A6D12'; x.font = (13 * d) + 'px Montserrat, sans-serif'; x.fillText('#bWithMe \u00b7 #OneUnbrokenLine \u00b7 baaskaraa.com', 14 * d, o.height - 14 * d);
    return o.toDataURL('image/png');
  }
  goSlide(i) {
    this.setState({ slide: (i + 7) % 7 });
    this.startSlides();
  }
  onScroll() {
    this.applyHeroPlayback();
    if (!this.state.markSeen) { var bm = BK.$('bmark'); if (bm && bm.getBoundingClientRect().top < window.innerHeight * 0.7) this.setState({ markSeen: true }); }
    var ids = ['top', 'journal', 'artist', 'works', 'statement', 'agam', 'puram', 'archive', 'engage', 'next', 'live'];
    var current = 'top';
    for (var i = 0; i < ids.length; i++) {
      var el = BK.$(ids[i]);
      if (el && BK.visible(el) && el.getBoundingClientRect().top <= 140) current = ids[i];
    }
    var y = window.scrollY || 0, last = this.lastY || 0, hide = this.state.navHidden;
    hide = false;
    this.lastY = y;
    var grp = (current === 'agam' || current === 'puram') ? 'statement' : current, list = this.subs()[grp] || [], sub = '';
    if (grp === 'works') sub = 'works-' + String(this.state.chapter || 'Art').toLowerCase();
    else if (grp === 'archive') { var av = BK.$('bk-archive-view'); sub = (av && av.getBoundingClientRect().top <= 160) ? (this.state.archTab || 'chronology') : 'archive-kit'; }
    else for (var j = 0; j < list.length; j++) { var se = BK.$(list[j][0]); if (se && se.getClientRects().length && se.getBoundingClientRect().top <= 160) sub = list[j][0]; }
    if (!sub && list.length) sub = list[0][0];
    if (current !== this.state.active || sub !== this.state.sub || hide !== this.state.navHidden) this.setState({ active: current, sub: sub, navHidden: hide });
  }
  subs() {
    /* second menu row, per section (two-layer menu, 28 Oct 2026) */
    return {
      artist: [['artist', 'Overview'], ['artist-story', 'The story'], ['artist-lineage', 'Lineage'], ['artist-recognition', 'Recognition'], ['chronology', 'Full record']],
      works: [['works-art', 'Art'], ['works-digital', 'Digital'], ['works-literature', 'Literature']],
      statement: [['statement', 'Not two'], ['agam', 'Agam'], ['puram', 'Puram']],
      archive: [['archive-kit', 'Press kit'], ['archive-full', 'Viewing Room'], ['chronology', 'Chronology'], ['catalogue', 'Catalogue'], ['projects', 'Projects'], ['documents', 'Documents & Media']]
    };
  }
  reveal(id) {
    /* addresses that need something opened first; the site runtime calls this before scrolling */
    var m;
    if (/^(chapter-[1-9]|artist-story)$/.test(id)) { if (!this.state.story) this.setState({ story: true }); return { sec: 'artist', to: id }; }
    if ((m = /^works-(art|digital|literature)$/.exec(id))) { var c = m[1].charAt(0).toUpperCase() + m[1].slice(1); this.setState({ chapter: c, filter: 'All', open: -1 }); return { sec: 'works', to: 'works' }; }
    return null;
  }
  works() {
    /* WHICH WORKS SHOW (22 Nov 2026): the archive decides. A work appears in Artworks when it is ticked
       "Feature in Artworks" (and "Show on baaskaraa.com") in the archive and published; title, year and status
       come from the archive. The list below only gives the LOOK of works already designed for this section
       (photo, crop, caption line, section). A featured work that is not in it gets its look from the archive.
       Entries without inv (project and studio photos) always show. HIDDEN_TEMP is used only for the moment
       before the archive data has loaded. */
    var HIDDEN_TEMP = ['Sacred Presence', 'Torso Study', 'Kolam Knot', 'சினேகம் தீர்ந்த காதல் · Sinegam Theerndha Kaadhal', 'சினேகம் தீர்ந்த காதல் · the sculpture', 'Two horses', 'Light on Scape Series-1', 'Abstract (gold and black)', 'Emergence'];
    var LOOK = [
      { inv: 'BK-2025-064', title: 'Kavi: study for a portrait of Suguna Baskar', year: '2025', medium: "HIMI artist gouache and Japanese gold paint on isometric grid paper, 29.7 \u00d7 21 cm \u00b7 study for a planned life-size portrait in oil and 24-carat gold", cat: 'Painting', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/73fa6749b65fa9d269e879e1d985e013-l.webp', pos: 'center', fit: 'contain', status: 'Enquire' },
      { inv: 'BK-2023-060', title: 'Sacred Presence', year: '2023', medium: 'Oil and gold leaf', cat: 'Painting', src: '/_blob/7571ad066ea9cc36dc402b78607c3630', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2020-053', title: 'Self-portrait', year: '2020', medium: "Ballpoint and colour pencil on paper \u00b7 signed and dated 29.3.20 \u00b7 looking within is not easy", cat: 'Drawing', src: '/_blob/0a8c0ebb12e6c6662865597edc6a4ed8', pos: 'center', fit: 'contain', status: 'Enquire' },
      { inv: 'BK-2020-077', keepTitle: true, title: 'Self-portrait, 13 April 2020', year: '2020', medium: "Orange pastel and cont\u00e9 on paper, 42 \u00d7 29.7 cm", cat: 'Drawing', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/cbc338c59e107dd7e43ae856277713fa-l.webp', pos: 'center', fit: 'contain', status: 'Enquire' },
      { inv: 'BK-2020-054', title: 'The Unbroken Line', year: '2020', medium: 'Pastel on paper', cat: 'Drawing', src: '/_blob/9d9201aa624824d5f64f9a82ccc5f985', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2020-055', title: 'Face, line study', year: '2020', medium: 'Pastel and ink on paper', cat: 'Drawing', src: '/_blob/6bf515999adf83f32546114591a3f337', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2020-056', title: 'Head, line study', year: '2020', medium: 'Oil pastel and pencil on paper', cat: 'Drawing', src: '/_blob/3d91c6ce5623c11ae766ba80b6c9773c', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2020-057', title: 'Installation Concept', year: '2020', medium: 'Pastel and pencil on paper', cat: 'Concept', src: '/_blob/05203e1ea313aa28892265b8652ee8c7', pos: 'center', status: 'Concept' },
      { inv: 'BK-2020-058', title: 'Torso Study', year: '2020', medium: 'Mixed media in gold mirror case', cat: 'Sculpture', src: '/_blob/48f5ea841735ea814339e2507bb1d045', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2014-047', title: 'Convergence', year: '2014', medium: 'Mixed media on silver ground', cat: 'Painting', src: '/_blob/335d0b1723868adb57865a30a8f311fa', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2014-048', title: 'Kolam Knot', year: '2014', medium: 'Painted relief, wall sculpture', cat: 'Sculpture', src: '/_blob/c457f647337ded2bab77794f73a3a613', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2014-049', title: 'சினேகம் தீர்ந்த காதல் · Sinegam Theerndha Kaadhal', year: '2014', medium: 'Digital sculpture printed on canvas, with oil · after the poem by Suguna Baskar, Golden Point Award 2013, 1st Prize', cat: 'Painting', src: '/_blob/834b474cda9a6c016a9262dd6fcf69e8', pos: 'center top', status: 'Enquire' },
      { inv: 'BK-2014-050', title: 'சினேகம் தீர்ந்த காதல் · the sculpture', year: '2014', medium: 'Digital sculpture · after the poem by Suguna Baskar · in development as a cast sculpture', cat: 'Concept', src: '/_blob/e2279d01771cef4e7aa49d6d1d9ae8ea', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2014-051', title: 'Look Within', year: '2014', medium: 'Acrylic on canvas, 6 \u00d7 4 ft (183 \u00d7 122 cm) \u00b7 shown on the studio floor with the artist', cat: 'Painting', src: '/_blob/bd7c13eeb1e132c85233e6387e14c1a7', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2014-052', title: 'Bird Sanctum', year: '2014', medium: 'Installation after the novel Kuruvi Kottam · Project LAVA, NAC', cat: 'Installation', src: '/_blob/ecf99a8ea52645c196803a9b0da839ba', pos: 'center', status: 'Public commission' },
      { title: 'Bird Sanctum, the nest', year: '2014', medium: 'Installation detail \u00b7 white birds around a red nest \u00b7 Project LAVA, NAC', cat: 'Installation', src: '/_blob/971aef6b1be0d46e3c2a58eafad4e328', pos: 'center', status: 'Public commission' },
      { title: 'Bird Sanctum, with the artist', year: '2014', medium: 'Installation at library@chinatown \u00b7 Project LAVA, NAC and NLB', cat: 'Installation', src: '/_blob/7a71bc2ba5db994de09e71c4681a5116', pos: 'center 30%', status: 'Public commission' },
      { title: 'Bird Sanctum, on tour', year: '2014', medium: 'Installation touring the public libraries \u00b7 Project LAVA', cat: 'Installation', src: '/_blob/a530a6dce3dc65e2653c243b02735f93', pos: 'center', status: 'Public commission' },
      { inv: 'BK-2013-046', title: 'GREY', year: '2013', medium: 'Rooftop murals for Maya Dance Theatre\'s production GREY, Singai Tamil Sangam, Little India · with Charlie Lim', cat: 'Installation', src: '/_blob/8438c0b648449fd0134b2c3c5dda1600', pos: 'center', status: 'Public work' },
      { title: 'In the studio, Singapore', year: '2004', medium: "Photograph", cat: 'Studio', src: '/_blob/d2b1595fad69ee2afc7f318057287f13', pos: 'center', status: 'Studio, 2004' },
      { title: 'In the studio, Singapore', year: '2004', medium: "Photograph", cat: 'Studio', src: '/_blob/4c21446775197356d15b224d59c4182b', pos: 'center', status: 'Studio, 2004' },
      { inv: 'BK-2004-038', title: 'Untitled (red and orange)', year: '2004', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/b6615e7a7bd3804962c9fc5f94cad97d', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2004-039', title: 'Untitled (blue and green)', year: '2004', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/57bf58c1b9e037355ee53084219e22cb', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-025', title: 'Abstract (violet and white)', year: '2000', medium: "Mixed media", cat: 'Painting', src: '/_blob/60db54a421b0f02437145b0d4671dedd', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-079', title: 'Untitled (green)', year: '2000', medium: "Acrylic on wood, 30 \u00d7 30 cm", cat: 'Painting', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/dc1076ac389c99628ac95ee2c82c9b74-l.webp', pos: 'center', fit: 'contain', status: 'Private collection' },
      { inv: 'BK-2000-080', title: 'Untitled (blue and orange)', year: '2000', medium: "Acrylic on wood, 30 \u00d7 30 cm", cat: 'Painting', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/9cfa4337359e17a74f09bffcb47f75e8-l.webp', pos: 'center', fit: 'contain', status: 'Private collection' },
      { inv: 'BK-2000-026', title: 'Untitled 2K, I', year: '2000', medium: "Mixed media \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/0ae24d64b50551c494447131481f7e3c', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-027', title: 'Untitled 2K, II', year: '2000', medium: "Mixed media \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/6317b3d92eb111e5c8434edc2e319585', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-028', title: 'Untitled 2K, III', year: '2000', medium: "Mixed media \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/216c3978f5eab73fe09a932b6d364a70', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-029', title: 'Untitled 2K, IV', year: '2000', medium: "Mixed media \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/d33d8e396c4379eee514e056948314c7', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-030', title: 'Untitled 2K, V', year: '2000', medium: "Mixed media \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/dc01d3abd53a20ab8826325b0d61e8bb', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-034', title: 'Abstract (red with symbols)', year: '2000', medium: "Oil on canvas \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/ee6c010b9d9a3241b09bffaa7fbc6b51', pos: 'center', status: 'Enquire' },
      { inv: 'BK-2000-035', title: 'Abstract (green and ochre)', year: '2000', medium: "Oil on canvas \u00b7 MFA, Chennai", cat: 'Painting', src: '/_blob/12b1ca9f3e0c52d65fe6332cf0d2ee85', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-013', title: 'Water reflections', year: '1998', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/4a0886ac8006e76a9aaaaf9d0768cb4f', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-014', title: 'Tree and herd at dusk', year: '1998', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/41fc4d1679ed3b759cdac884781d2a42', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-015', title: 'Blue hills, rocks and palms', year: '1998', medium: "Watercolour on paper", cat: 'Painting', src: '/_blob/e0146b97854173937d43fad0e96258fe', pos: 'center', status: 'Sold' },
      { inv: 'BK-1998-016', title: 'My Native Land', year: '1998', medium: "Oil on canvas \u00b7 VTI Gandhi Centenary Memorial Award", cat: 'Painting', src: '/_blob/f723bb7a2aa3afd8289da14a9cbeede5', pos: 'center', status: 'Private collection' },
      { inv: 'BK-2000-031', title: 'Sleeping Figure', year: '1998', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/72763affba90410c1312676285d3b70b', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-017', title: 'Portrait of an elder (bearded)', year: '1998', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/aa8d3bd5df85008bbc452560d15f3ef4', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-018', title: 'Portrait of an elder', year: '1998', medium: "Watercolour on paper", cat: 'Painting', src: '/_blob/1d8a6a6838484560bc7fdcfebedce465', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-019', title: 'Abstract (earth and white)', year: '1998', medium: "Mixed media", cat: 'Painting', src: '/_blob/db0580be12f65b78f2f9906adf1d68bf', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-020', title: 'Cliff path (violet)', year: '1998', medium: "Watercolour on paper", cat: 'Painting', src: '/_blob/52e374acb75b89af47709a5fc26ada11', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-021', title: 'Three Elders', year: '1998', medium: "Charcoal on joined newsprint (full size)", cat: 'Drawing', src: '/_blob/98906c51eb7af139fb38b0f9ad7d43a6', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-041', title: 'Fort landscape with goats', year: '1998', medium: "Acrylic on canvas, 120 \u00d7 90 cm", cat: 'Painting', src: '/_blob/ce12693f8272f45dae986da341b3fbb1', pos: 'center', status: 'Private collection' },
      { inv: 'BK-1998-042', title: 'Composition (landscape)', year: '1998', medium: "Acrylic on canvas, 90 \u00d7 60 cm", cat: 'Painting', src: '/_blob/22bb8ce5284ce8ff265900a92fb04e19', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1998-022', title: 'Two horses running', year: '1998', medium: 'Oil on canvas, 240 \u00d7 180 cm \u00b7 private commission', cat: 'Painting', src: '/_blob/a0d60bebd44c13abf2b246d5708e0cc2', pos: 'center', status: 'Commission (private)' },
      { inv: 'BK-1998-024', title: 'Two horses', year: '1998', medium: 'Oil on canvas, 90 \u00d7 120 cm \u00b7 private commission', cat: 'Painting', src: '/_blob/525876d74e4a5ebe94dd465bc58a3bc1', pos: 'center', status: 'Commission (private)' },
      { inv: 'BK-1998-043', title: 'Light on Scape Series-1', year: '1998', medium: "Acrylic on paper, 90 \u00d7 120 cm \u00b7 Tamil Nadu State Award", cat: 'Painting', src: '/_blob/06a63ee5e0cbe33dc81d9fbb86fc731e', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1997-078', title: 'Ship at Kasimedu', year: '1997', medium: "Acrylic on canvas, 91 \u00d7 122 cm", cat: 'Painting', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/be2d54fedb0552f7fe5edb3a42e63ac5-l.webp', pos: 'center', fit: 'contain', status: 'Private collection' },
      { inv: 'BK-1997-044', title: 'Portrait of Senthil Kumaran', year: '1997', medium: "Pen and ink on paper \u00b7 one continuous line", cat: 'Drawing', src: '/_blob/8cacd1a0d5dec1faa6c4689f093973a4', pos: 'center top', status: 'Private collection' },
      { inv: 'BK-1997-045', title: 'Hill path', year: '1997', medium: "Acrylic on canvas · Ooty series \u00b7 an imagined landscape, shaped by the college study trip, not a real place · an early experiment with the new medium · Collection of sculptor Rubesh Kannan", cat: 'Painting', src: '/_blob/ff200e6d459b6cd7339caae1e2fdcc74', thumb: '/_blob/e01192a56bf632ab18f65c1d65889325', pos: 'center', status: 'Private collection' },
      { inv: 'BK-1997-008', title: 'Herder with goats', year: '1997', medium: "Watercolour on paper \u00b7 Ooty series \u00b7 an imagined landscape, shaped by the college study trip", cat: 'Painting', src: '/_blob/646da263c9ff42410e1ac4245afa0f53', pos: 'center', status: 'Private collection' },
      { inv: 'BK-1997-009', title: 'Village lane', year: '1997', medium: "Watercolour on paper \u00b7 Ooty series \u00b7 an imagined landscape, shaped by the college study trip", cat: 'Painting', src: '/_blob/5d79c93603f694e950d6775af24ed014', pos: 'center', status: 'Not for sale' },
      { inv: 'BK-1997-010', title: 'Tree, cattle and farmer', year: '1997', medium: "Watercolour on paper \u00b7 Ooty series \u00b7 an imagined landscape, shaped by the college study trip", cat: 'Painting', src: '/_blob/e7a0a5d1f12ed7459cd858ef4a977481', pos: 'center', status: 'Sold' },
      { inv: 'BK-1997-011', title: 'Lotus pond', year: '1997', medium: "Watercolour on paper", cat: 'Painting', src: '/_blob/a2521a3bf02456d1e237530569dd05fd', pos: 'center', status: 'Not for sale' },
      { inv: 'BK-1997-012', title: 'Great tree, two figures', year: '1997', medium: "Watercolour on paper \u00b7 Ooty series \u00b7 an imagined landscape, shaped by the college study trip", cat: 'Painting', src: '/_blob/cbdf1b2d1f5e1ca2745edafa871c1e6e', pos: 'center', status: 'Sold' },
      { inv: 'BK-1997-032', title: 'Seated Figure', year: '1997', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/0d929a9cc7dbd6eeea9caec23bf3c8e7', thumb: '/_blob/4047576e44c5ac0c4f010512380e29e8', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1997-040', title: 'Life study', year: '1997', medium: "Charcoal on paper, 50 \u00d7 70 cm", cat: 'Drawing', src: '/_blob/3413dca48b1ca156b6d93b5763f8225f', pos: 'center', status: 'Not for sale' },
      { inv: 'BK-1996-001', title: 'Banyan, Theosophical Society, Adyar', year: '1996', medium: "Acrylic on canvas \u00b7 painted in the open air, Theosophical Society, Adyar, Chennai", cat: 'Painting', src: '/_blob/a0f1e9b46df79f76b203d67952d83a45', pos: 'center', status: 'Sold' },
      { inv: 'BK-1996-002', title: 'Abstract (gold and black)', year: '1996', medium: "Mixed media \u00b7 acquired for the national collection, National Gallery of Modern Art, New Delhi, 1997", cat: 'Painting', src: '/_blob/391ac8e76e892260a27cf3fbb7715747', pos: 'center', status: 'National collection' },
      { inv: 'BK-1996-003', title: 'Blue forest path', year: '1996', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/5f8aeb35e877a0002fd026328619f941', pos: 'center', status: 'Sold' },
      { inv: 'BK-1996-004', title: 'Fields under evening sky', year: '1996', medium: "Oil on canvas", cat: 'Painting', src: '/_blob/981db5f1ab9087f98b2e1f39de1559c9', pos: 'center', status: 'Private collection' },
      { inv: 'BK-1996-005', title: 'Still life with pomegranate', year: '1996', medium: "Watercolour on paper", cat: 'Painting', src: '/_blob/994f86bb37001b032a4989177fbaad80', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1996-006', title: 'Palms', year: '1996', medium: "Charcoal on paper", cat: 'Drawing', src: '/_blob/3897a7779721fa2f107b70e6a6a7327e', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1996-007', title: 'Bamboo thicket', year: '1996', medium: "Charcoal on paper", cat: 'Drawing', src: '/_blob/c6a19bb06fb979ce44192fd92838cd16', pos: 'center', status: 'Enquire' },
      { inv: 'BK-1992-075', title: 'Nandi', year: '1992', medium: "Ink on cotton cloth, with colour washes \u00b7 drawn for the Amuthupadaiyal festival, Arulmigu Mariyamman Temple, Irumbulikkurichi", cat: 'Drawing', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/7f2a9494691650c0fc2e528fb951b859-l.webp', pos: 'center', fit: 'contain', status: 'Public work' },
      { inv: 'BK-1992-076', title: 'Kamadhenu', year: '1992', medium: "Ink on cotton cloth, with colour washes \u00b7 drawn for the Amuthupadaiyal festival, Arulmigu Mariyamman Temple, Irumbulikkurichi", cat: 'Drawing', src: 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/6e9428204719542ccfa7b48570f9152e-l.webp', pos: 'center', fit: 'contain', status: 'Public work' },
      { inv: 'BK-2020-059', title: 'Emergence', year: '2020', medium: '3D digital sculpture · Stillness opened into pure observation. A dialogue began with no intention: questions arose and answered themselves. This work is what remained.', cat: 'Digital', src: '/_blob/d01cc77666d1f3280807d635a18f08ea', pos: 'center', status: 'Edition on request' },
      { inv: 'BK-2024-061', title: 'Coral Figures', year: '2012', medium: '3D digital composition, series of 5', cat: 'Digital', src: '/_blob/00de530c8f67b2982dfaa07bb08a4414', pos: '30% center', status: 'Edition on request' },
      { inv: 'BK-2024-062', title: 'Coral Figures, Bow', year: '2012', medium: '3D digital sculpture', cat: 'Digital', src: '/_blob/75396a15219fcfb9079bd36d91fe1d27', pos: 'center', status: 'Edition on request' }
    ];
    var arch = (typeof BK !== 'undefined' && BK.archWorks) ? BK.archWorks() : null;
    if (!arch) return LOOK.filter(function (w) { return HIDDEN_TEMP.indexOf(w.title) < 0; });
    var STATUS = { 'Digital edition': 'Edition on request' };
    var CDN = 'https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/';
    var byInv = {}; arch.forEach(function (a) { byInv[a.inv] = a; });
    var catOf = function (a) {
      var c = a.category || '', m = (a.medium || '').toLowerCase();
      if (c === 'Digital' || /digital/.test(m)) return 'Digital';
      if (/sculpt|relief|cast/.test(c.toLowerCase() + ' ' + m)) return 'Sculpture';
      if (c === 'Installation' || c === 'Concept' || c === 'Drawing') return c;
      if (/pencil|charcoal|ink|ballpoint|pastel|cont/.test(m) && !/acrylic|oil|gouache|watercolour/.test(m)) return 'Drawing';
      return 'Painting';
    };
    var fromArch = function (a, look) {
      var front = (a.images || []).filter(function (i) { return i.kind === 'front'; })[0] || (a.images || [])[0];
      var w = Object.assign({}, look || { medium: [a.medium, a.size].filter(Boolean).join(', '), cat: catOf(a), src: front ? CDN + front.id + '-l.webp' : '', pos: 'center', fit: 'contain' });
      w.inv = a.inv; w.title = look && look.keepTitle ? look.title : a.title; w.year = String(a.year || '');
      w.status = a.status ? (STATUS[a.status] || a.status) : ((look && look.status) || 'Enquire');
      return w;
    };
    var shown = {}, out = [];
    LOOK.forEach(function (l) {
      if (!l.inv) { out.push(l); return; }
      var a = byInv[l.inv];
      if (a && a.feature) { out.push(fromArch(a, l)); shown[a.inv] = true; }
    });
    arch.forEach(function (a) {
      if (!a.feature || shown[a.inv] || a.category === 'Poem') return;
      var w = fromArch(a), dig = w.cat === 'Digital', at = out.length;
      for (var i = 0; i < out.length; i++) { if ((out[i].cat === 'Digital') === dig && +out[i].year < +w.year) { at = i; break; } }
      out.splice(at, 0, w);
    });
    return out;
  }
  startAw() {
    var self = this;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { this.setState({ awPlay: { art: false, digital: false, lit: false }, rcPlay: { artist: false, india: false, usa: false, sg: false }, egPlay: { collect: false, patron: false, commission: false, visit: false } }); }
    this.awTimer = setInterval(function () {
      var idx = Object.assign({}, self.state.awIdx), p = self.state.awPlay, sets = self.awSets(), ch = false;
      ['art', 'digital', 'lit'].forEach(function (k) { if (p[k]) { idx[k] = (idx[k] + 1) % sets[k].length; ch = true; } });
      if (ch) self.setState({ awIdx: idx });
      var ri = Object.assign({}, self.state.rcIdx), rp = self.state.rcPlay, rs = self.rcSets(), rch = false;
      Object.keys(rs).forEach(function (k) { if (rp[k]) { ri[k] = (ri[k] + 1) % rs[k].length; rch = true; } });
      if (rch) self.setState({ rcIdx: ri });
      var ei = Object.assign({}, self.state.egIdx), ep = self.state.egPlay, es = self.egSets(), ech = false;
      Object.keys(es).forEach(function (k) { if (ep[k]) { ei[k] = (ei[k] + 1) % es[k].length; ech = true; } });
      if (ech) self.setState({ egIdx: ei });
    }, 3600);
  }
  awSets() {
    var awKey = (typeof BK !== 'undefined' && BK.archWorks && BK.archWorks()) ? 'arch' : 'pre';
    if (this._awSets && this._awKey === awKey) return this._awSets;
    this._awKey = awKey;
    var all = this.works();
    var by = function (t) { for (var i = 0; i < all.length; i++) if (all[i].title.indexOf(t) === 0) return all[i]; return null; };
    var art = ['Sacred Presence', 'சினேகம் தீர்ந்த காதல் · Sinegam', 'Bird Sanctum, the nest', 'Kolam Knot', 'The Unbroken Line', 'Convergence', 'Banyan, Theosophical Society, Adyar', 'Torso Study', 'Water reflections', 'Untitled 2K, I'].map(by).filter(Boolean).map(function (w) { return { isImg: true, src: w.src, pos: w.pos || 'center', label: w.title + ' · ' + w.year }; });
    var digital = all.filter(function (w) { return w.cat === 'Digital'; }).map(function (w) { return { isImg: true, src: w.src, pos: w.pos || 'center', label: w.title + ' · ' + w.year }; });
    var lit = [
      ['On creation', 'Stillness opens into observation.\nA dialogue begins without intention.\nQuestions arise and answer themselves.\nWhat remains is the artwork.'],
      ['On art', 'Understanding is all.\nExpression is art.\nExpression alone doesn’t become art.'],
      ['Statement II', 'I think in the digital.\nI reach to make it physical.\nBetween the two — a loss, unnamed.'],
      ['On life', 'Understanding is all.\nExpression is life.\nExpression alone doesn’t become life.'],
      ['Statement I', 'This world searches for artists.\nBut those who step forward\nare imitators, recreators,\ncareful copiers…'],
      ['Golden Point Award', 'Tamil Poetry, 2011 and 2013.\nTwo poets, one home, one language.']
    ].map(function (t) { return { isTxt: true, label: t[0], text: t[1] }; });
    this._awSets = { art: art, digital: digital, lit: lit };
    return this._awSets;
  }
  runIntro() {
    var self = this, seen = BK.seen();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduce) { this.setState({ intro: 'off', introDraw: true }); return; }
    this.introTimers = [
      setTimeout(function () { self.setState({ introDraw: true }); }, 120),
      setTimeout(function () { self.setState({ intro: 'off' }); }, 2600),
      setTimeout(function () { self.setState({ hLbl: 'a' }); }, 350),
      setTimeout(function () { self.setState({ hLbl: 'ap' }); }, 2500),
      setTimeout(function () { self.setState({ hLbl: 'p' }); }, 3700),
      setTimeout(function () { self.setState({ hLbl: 'h' }); }, 4900),
      setTimeout(function () { self.setState({ hLbl: '' }); }, 8400)
    ];
  }
  rcSets() {
    if (this._rcSets) return this._rcSets;
    var B = function (id) { return '/_blob/' + id; };
    var im = function (id, label, fit, pos) { return { isImg: true, src: B(id), label: label, fit: fit || 'contain', pos: pos || 'center' }; };
    this._rcSets = {
      artist: [
        im('fbfa54ec33ddc83e52e6663fdd838f40', 'baaskaraa · photograph by Deva Baskar', 'cover', '30% 25%'),
        im('b96ecfe52e521411043b2a6fe4f7ca94', 'With Suguna Baskar at the Golden Point Award, 2013: her 1st Prize, his 3rd, for Tamil poetry'),
        im('d2b1595fad69ee2afc7f318057287f13', 'In the studio, Singapore, 2004'),
        im('4c21446775197356d15b224d59c4182b', 'In the studio, Singapore, 2004')
      ],
      india: [
        im('391ac8e76e892260a27cf3fbb7715747', '1997 · Abstract (gold and black) · National Gallery of Modern Art, New Delhi, national collection'),
        im('8185b280f940e5f11f1b28cef88d337f', '1998 · Receiving the painting prize, Gandhi Mandapam, Chennai'),
        im('f723bb7a2aa3afd8289da14a9cbeede5', '1998 · My Native Land · Victoria Technical Institute award'),
        im('06a63ee5e0cbe33dc81d9fbb86fc731e', '1998 · Light on Scape Series-1 · Tamil Nadu State Award'),
        im('aa4ccb6edb9097aa2012a1e872d01ccb', '1999 · Victoria Technical Institute, Mahatma Gandhi Birth Centenary Memorial Award')
      ],
      usa: [
        im('e3d509517cbfbf36e430ecf65ead61ee', '2015 · PromaxBDA Global Excellence Award, Bronze, Los Angeles · for CNA, Mediacorp'),
        { isVid: true, src: B('2a61142416205ac763a5a5b6380a1090'), poster: B('a75605ac6e384582f6f962af4f65e180'), label: 'CNA brand animation, concept to creation · © Mediacorp' },
        im('75aa4a699493cd0ffdcb81a846d595bb', 'At work in the CNA newsroom: motion design for an international news channel')
      ],
      sg: [
        im('036c7a1032e65d92936861ab67fdf272', '2011 · 2013 · Golden Point Award, Tamil Poetry, National Arts Council'),
        im('83d9fdd77e04b5acec37090a8bb35685', 'Tamil Murasu, November 2013: Suguna 1st Prize, Baskar 3rd Prize'),
        im('3556958c05ecf413bae5e86e65b6f7f2', 'Tabla!, 16 May 2014 · Bird Sanctum, Project LAVA, NAC and NLB')
      ]
    };
    return this._rcSets;
  }
  rcPanel(k, name, no) {
    var self = this, list = this.rcSets()[k], cur = this.state.rcIdx[k] % list.length, playing = this.state.rcPlay[k];
    return {
      name: name, no: no, pos: (cur + 1) + ' / ' + list.length,
      slides: list.map(function (s, i) { var on = i === cur; return Object.assign({ poster: '', fit: 'contain', pos: 'center' }, s, { isImg: !!s.isImg, isVid: !!s.isVid, blur: !!s.isImg && (s.fit || 'contain') === 'contain', op: on ? 1 : 0, bop: on ? 1 : 0, zoom: on && playing ? 'scale(1.05)' : 'scale(1)' }); }),
      caption: list[cur].label,
      dots: list.map(function (s, i) { return { bg: i === cur ? '#D4AF37' : 'rgba(245,245,240,0.25)' }; }),
      paused: !playing, toggleIcon: playing ? '❚❚' : '▶', toggleAria: playing ? 'Pause' : 'Play',
      toggle: function (e) { if (e && e.stopPropagation) e.stopPropagation(); var p = Object.assign({}, self.state.rcPlay); p[k] = !p[k]; self.setState({ rcPlay: p }); }
    };
  }
  egSets() {
    if (this._egSets) return this._egSets;
    var all = this.works();
    var by = function (t, label) { for (var i = 0; i < all.length; i++) if (all[i].title === t) return { isImg: true, src: all[i].src, label: label, fit: 'cover', pos: all[i].pos || 'center' }; return null; };
    var B = function (id, label, fit) { return { isImg: true, src: '/_blob/' + id, label: label, fit: fit || 'cover', pos: 'center' }; };
    this._egSets = {
      collect: [by('Untitled (red and orange)', 'Signed works, from prints to monumental.'), by('Abstract (violet and white)', 'Signed works, from prints to monumental.'), by('Blue hills rocks and palms', 'Signed works, from prints to monumental.')].filter(Boolean),
      patron: [by('Installation Concept', 'Be there from the first line.'), by('Head, line study', 'Be there from the first line.'), by('Face, line study', 'Be there from the first line.')].filter(Boolean),
      commission: [by('Portrait of an elder (bearded)', 'Portraits and large oils, from life.'), by('Sleeping Figure', 'Portraits and large oils, from life.'), by('Portrait of an elder', 'Portraits and large oils, from life.')].filter(Boolean),
      visit: [B('bd7c13eeb1e132c85233e6387e14c1a7', 'The studio is open, by appointment.')].filter(Boolean)
    };
    return this._egSets;
  }
  egPanel(k, name, no, cta, href) {
    var self = this, list = this.egSets()[k], cur = this.state.egIdx[k] % list.length, playing = this.state.egPlay[k], open = this.state.egOpen === k;
    return {
      name: name, no: no, pos: '', cta: cta, href: href,
      slides: list.map(function (s, i) { var on = i === cur; return Object.assign({ poster: '', fit: 'cover', pos: 'center' }, s, { isImg: true, isVid: false, blur: s.fit === 'contain', op: on ? 1 : 0, bop: on ? 1 : 0, zoom: on && playing ? 'scale(1.05)' : 'scale(1)' }); }),
      caption: list[cur].label,
      dots: list.map(function (s, i) { return { bg: i === cur ? '#D4AF37' : 'rgba(245,245,240,0.25)' }; }),
      paused: !playing, toggleIcon: playing ? '❚❚' : '▶', toggleAria: playing ? 'Pause' : 'Play',
      toggle: function (e) { if (e && e.stopPropagation) e.stopPropagation(); var p = Object.assign({}, self.state.egPlay); p[k] = !p[k]; self.setState({ egPlay: p }); },
      moreLabel: open ? 'LESS ↑' : 'READ MORE',
      toggleMore: function () { var nx = self.state.egOpen === k ? '' : k; self.setState({ egOpen: nx }); if (nx) setTimeout(function () { var el = BK.$('eg-detail'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, 60); }
    };
  }
  renderVals() {
    var self = this;
    var heroMobile = this.state.heroMobile;
    var heroVideoSrc = heroMobile ? '/_blob/17d7f9bad3486730d71d577d079e87fc' : '/_blob/a38504445724083f1a6f1e817c331292';
    var heroPosterSrc = heroMobile ? '/_blob/ce627d031c5749f59019d192a9e63325' : '/_blob/18f4a9de3902e93b1cc0d318dcf9f310';
    var now = Date.now(), dd = new Date(now), live = false, target = 0;
    for (var q = -1; q < 8; q++) { var cand = Date.UTC(dd.getUTCFullYear(), dd.getUTCMonth(), dd.getUTCDate() + q, 12, 0, 0); if (new Date(cand).getUTCDay() !== 6) continue; if (now >= cand && now < cand + 5400000) { live = true; target = cand; break; } if (cand > now) { target = cand; break; } }
    var left = Math.max(0, target - now), dys = Math.floor(left / 86400000), hrs = Math.floor(left % 86400000 / 3600000), mins = Math.floor(left % 3600000 / 60000);
    var cd = (dys ? dys + 'd ' : '') + hrs + 'h ' + mins + 'm';
    var tz = new Date(target), icsStart = tz.getUTCFullYear() + String(tz.getUTCMonth() + 1).padStart(2, '0') + String(tz.getUTCDate()).padStart(2, '0') + 'T120000Z';
    var SL = [['/_blob/ae95672147c0f5818844b10ae777168f', '01', 'The Word'], ['/_blob/9e51cd938c38fbd3a365c6ef805944fc', '02', 'The Line'], ['/_blob/5c7eb60a8b452d6d8fa31665b442ed1a', '03', 'The Image'], ['/_blob/f7eb850711d99f547fb0ea625f2eec21', '04', 'The Object'], ['/_blob/2e9d2dc2de2024752177dc5d5147f45c', '05', 'The Space'], ['/_blob/f25ebe2c6a4b228acd86fedbfe720504', '06', 'The Experience'], ['/_blob/819580e6194d00d0595dd7b19a79a4ed', '07', 'Digital / VR']];
    var cur = this.state.slide;
    var slides = SL.map(function (x, i) { return { src: x[0], alt: 'Vinayagar Agaval, ' + x[2], op: i === cur ? '1' : '0', dot: i === cur ? '#D4AF37' : 'transparent', thumbOp: i === cur ? '1' : '0.55', pick: function () { self.goSlide(i); } }; });
    var navDefs = [['journal', 'Now'], ['artist', 'The Artist'], ['works', 'Artworks'], ['statement', 'Awaken'], ['archive', 'Archive'], ['engage', 'Engage'], ['next', 'Next']];
    var ch = this.state.chapter;
    var all = this.works().filter(function (w) { return ch === 'Digital' ? w.cat === 'Digital' : w.cat !== 'Digital'; });
    var shown = ch === 'Art' && this.state.filter !== 'All' ? all.filter(function (w) { return self.state.filter === 'Available' ? /^(Available|Reserved|Sold)$/.test(w.status) : w.cat === self.state.filter; }) : all;
    var open = this.state.open;
    var openWork = open >= 0 && open < shown.length ? shown[open] : { title: '', year: '', medium: '', src: '', status: '' };
    var cats = ['All', 'Available', 'Painting', 'Drawing', 'Sculpture', 'Installation', 'Studio', 'Concept'];
    var invOf = function (w) { if (w && w.inv) return w.inv; return (typeof BK !== 'undefined' && BK.inv && w && w.title) ? BK.inv(w.title, w.year) : ''; };
    var withOpen = shown.map(function (w, i) { var inv = invOf(w); return Object.assign({}, w, { inv: inv, tip: inv ? inv + ' · ' + w.title + ', ' + w.year : w.title + ', ' + w.year, fit: w.fit || 'cover', thumb: w.thumb || w.src, open: function () { if (typeof BK !== 'undefined' && BK.openCards) BK.openCards(shown.map(function (x) { return { inv: invOf(x), src: x.src, title: x.title, year: x.year, medium: x.medium, status: x.status }; }), i); else self.setState({ open: i }); } }); });
    var aw_st = this.state, aw_sets = this.awSets(), aw_all = this.works();
    var aw_names = { art: 'ART', digital: 'DIGITAL', lit: 'LITERATURE' }, aw_chs = { art: 'Art', digital: 'Digital', lit: 'Literature' };
    var aw_nums = { art: '01', digital: '02', lit: '03' };
    var aw_panels = ['art', 'digital', 'lit'].map(function (k) {
      var list = aw_sets[k], cur = aw_st.awIdx[k], playing = aw_st.awPlay[k], isOpen = aw_st.awCh === aw_chs[k];
      return {
        name: aw_names[k], no: aw_nums[k] + ' · ' + aw_names[k].toLowerCase(), pos: (cur + 1) + ' / ' + list.length,
        slides: list.map(function (s, i) { return Object.assign({}, s, { op: i === cur ? 1 : 0, zoom: i === cur && playing ? 'scale(1.06)' : 'scale(1)', isImg: !!s.isImg, isTxt: !!s.isTxt }); }),
        caption: list[cur].isTxt ? 'Writing · ' + list[cur].label : list[cur].label,
        dots: list.map(function (s, i) { return { bg: i === cur ? '#D4AF37' : 'rgba(245,245,240,0.25)' }; }),
        paused: !playing, toggleIcon: playing ? '❚❚' : '▶', toggleAria: playing ? 'Pause' : 'Play',
        toggle: function (e) { if (e && e.stopPropagation) e.stopPropagation(); var p = Object.assign({}, self.state.awPlay); p[k] = !p[k]; self.setState({ awPlay: p }); },
        moreLabel: isOpen ? 'SHOW LESS ↑' : 'SHOW MORE · ' + aw_names[k] + ' ↓',
        moreStyle: isOpen ? 'background: #D4AF37; color: #1A1A1D' : '',
        more: function () { var next = self.state.awCh === aw_chs[k] ? '' : aw_chs[k]; self.setState({ awCh: next, awOpen: -1, awLimit: 8 }); if (next) setTimeout(function () { var el = BK.$('aw-gallery'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); }
      };
    });
    var aw_cats = ['All', 'Painting', 'Drawing', 'Sculpture', 'Installation', 'Studio', 'Concept'];
    var aw_artAll = aw_all.filter(function (w) { return w.cat !== 'Digital'; });
    var aw_artShown = aw_st.awFilter === 'All' ? aw_artAll : aw_artAll.filter(function (w) { return w.cat === aw_st.awFilter; });
    var aw_mk = function (w) { var gi = aw_all.indexOf(w); return Object.assign({}, w, { thumb: w.thumb || w.src, fit: w.fit || 'cover', pos: w.pos || 'center', open: function () { self.setState({ awOpen: gi }); } }); };
    var aw_ow = aw_st.awOpen >= 0 ? aw_all[aw_st.awOpen] : { title: '', src: '', year: '', medium: '' };
    return {
      rcArtist: [this.rcPanel('artist', 'baaskaraa', 'the artist')],
      navGo: this.state.navGo ? 'go' : '',
      navDraw: function () { self.setState({ navGo: false }); setTimeout(function () { self.setState({ navGo: true }); }, 30); clearTimeout(self.navT); self.navT = setTimeout(function () { self.setState({ navGo: false }); }, 1900); },
      introOff: this.state.introDraw ? 0 : 1, introTrans: this.state.introDraw ? 'stroke-dashoffset 3s cubic-bezier(.55,0,.35,1)' : 'none',
      hAgamOp: (this.state.hLbl === 'a' || this.state.hLbl === 'ap') ? 1 : 0, hPuramOp: (this.state.hLbl === 'ap' || this.state.hLbl === 'p') ? 1 : 0,
      heroOp: this.state.intro === 'on' ? 0 : 1, heroShift: this.state.intro === 'on' ? 'translateY(14px)' : 'none',
      markOffF: (this.state.markSeen && !this.state.markRev) ? 0 : 1, markOffR: (this.state.markSeen && this.state.markRev) ? 0 : 1,
      markTransF: (this.state.markSeen && !this.state.markRev) ? 'stroke-dashoffset 4.2s cubic-bezier(.55,0,.35,1)' : 'none',
      markTransR: (this.state.markSeen && this.state.markRev) ? 'stroke-dashoffset 4.2s cubic-bezier(.55,0,.35,1)' : 'none',
      markOp1: this.state.markSeen ? 1 : 0, markOp2: this.state.markSeen ? 1 : 0, markOp3: this.state.markSeen ? 1 : 0,
      markTransP: this.state.markSeen ? (this.state.markRev ? 'opacity 1s ease 3.2s' : 'opacity 1s ease .3s') : 'none',
      markTransA: this.state.markSeen ? (this.state.markRev ? 'opacity 1s ease .3s' : 'opacity 1s ease 3.2s') : 'none',
      markTrans3: this.state.markSeen ? 'opacity 1s ease 4.3s' : 'none',
      markHint: this.state.markRev ? 'AGAM → PURAM · TAP TO REVERSE' : 'PURAM → AGAM · TAP TO REVERSE',
      replayMark: function () { var r = !self.state.markRev; self.setState({ markSeen: false, markRev: r }); setTimeout(function () { self.setState({ markSeen: true }); }, 80); },
      artistPanels: [this.rcPanel('artist', 'THE ARTIST', '01 · the artist'), this.rcPanel('india', 'INDIA', '02 · india'), this.rcPanel('usa', 'USA', '03 · usa'), this.rcPanel('sg', 'SINGAPORE', '04 · singapore')],
      egPanels: [this.egPanel('collect', 'COLLECT', '01', 'PRICE LIST', 'mailto:studio@baaskaraa.com?subject=%5BEnquiry%5D%20Price%20list'), this.egPanel('patron', 'PATRON', '02', 'APPLY', 'mailto:studio@baaskaraa.com?subject=%5BEnquiry%5D%20Founding%20patron'), this.egPanel('commission', 'COMMISSION', '03', 'ENQUIRE', 'mailto:studio@baaskaraa.com?subject=%5BEnquiry%5D%20Commission'), this.egPanel('visit', 'VISIT', '04', 'ARRANGE', 'mailto:studio@baaskaraa.com?subject=%5BEnquiry%5D%20Studio%20visit')],
      egShowCollect: this.state.egOpen === 'collect', egShowPatron: this.state.egOpen === 'patron', egShowCommission: this.state.egOpen === 'commission', egShowVisit: this.state.egOpen === 'visit',
      rcPanels: [this.rcPanel('india', 'INDIA', '01 · india'), this.rcPanel('usa', 'USA', '02 · usa'), this.rcPanel('sg', 'SINGAPORE', '03 · singapore')],
      awPanels: aw_panels,
      awOpenArt: aw_st.awCh === 'Art', awOpenDigital: aw_st.awCh === 'Digital', awOpenLit: aw_st.awCh === 'Literature',
      awArtCount: aw_artShown.length,
      awFilters: aw_cats.map(function (c) { var on = aw_st.awFilter === c; return { label: c, pick: function () { self.setState({ awFilter: c, awLimit: 8 }); }, style: on ? 'background: #D4AF37; color: #1A1A1D; border-color: #D4AF37' : '' }; }),
      awArtGrid: aw_artShown.slice(0, aw_st.awLimit).map(aw_mk),
      awHasMore: aw_artShown.length > aw_st.awLimit, awShownCount: Math.min(aw_st.awLimit, aw_artShown.length),
      awMore: function () { self.setState({ awLimit: self.state.awLimit + 8 }); }, awAll: function () { self.setState({ awLimit: 999 }); },
      awDigiGrid: aw_all.filter(function (w) { return w.cat === 'Digital'; }).map(aw_mk),
      awHasOpen: aw_st.awOpen >= 0, awWork: aw_ow, awClose: function () { self.setState({ awOpen: -1 }); },
      heroVideoSrc: heroVideoSrc, heroPosterSrc: heroPosterSrc, heroVideoOp: this.state.heroPlaying ? '1' : '0',
      heroPlayLabel: this.state.heroPaused ? 'Play' : 'Pause',
      heroOnPlaying: function () { self.setState({ heroPlaying: true }); },
      heroToggle: function () { self.setState({ heroPaused: !self.state.heroPaused }); self.applyHeroPlayback(); },
      liveDot: live ? '#E5484D' : '#D4AF37', liveBadge: live ? 'LIVE NOW' : 'NEXT LIVE', liveCount: live ? 'On now on YouTube and Instagram' : 'Starts in ' + cd,
      icsHref: 'data:text/calendar;charset=utf-8,' + encodeURIComponent('BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//baaskaraa//studio//EN\r\nBEGIN:VEVENT\r\nUID:saturday-studio@baaskaraa.com\r\nDTSTART:' + icsStart + '\r\nDURATION:PT1H30M\r\nRRULE:FREQ=WEEKLY;BYDAY=SA\r\nSUMMARY:baaskaraa \u00b7 Saturday Studio Live\r\nDESCRIPTION:Painting in the open. Watch at youtube.com/@baaskaraa\r\nEND:VEVENT\r\nEND:VCALENDAR'),
      week: [
        { day: 'DAILY', what: 'One Line a Day', where: '60-second reel · Instagram, TikTok, YouTube Shorts' },
        { day: 'WED', what: 'From Plant to Form', where: 'Process film · YouTube, Instagram' },
        { day: 'FRI', what: 'Tamil Verse, Drawn', where: 'A line of poetry, drawn live · Instagram, Facebook' },
        { day: 'SAT', what: 'Saturday Studio Live, 8 pm', where: 'Live painting, questions answered · YouTube, Instagram' },
        { day: 'MONTH', what: 'Agam Talks', where: 'A live dialogue on stillness and making · YouTube, Threads' }
      ],
      realm: [
        { tag: 'Augmented reality', name: 'Sculpture in your room', line: 'Place a sculpture on your table through your phone camera, at true scale.' },
        { tag: 'Virtual gallery', name: 'Walk through the work', line: 'A series as a space you enter, room by room, on the web or in a headset.' },
        { tag: 'Digital editions', name: 'Certified digital works', line: 'Limited editions of digital sculpture, each with a signed certificate of authenticity.' },
        { tag: 'Live archive', name: 'Every session, kept', line: 'Saturday Studio and Agam Talks, searchable and replayable, the studio\u2019s memory.' }
      ],
      lineMsg: this.state.lineMsg,
      saveLine: function () { var u = self.lineImage(); if (!u) return; var a = document.createElement('a'); a.href = u; a.download = 'my-one-unbroken-line.png'; document.body.appendChild(a); a.click(); a.remove(); self.setState({ lineMsg: 'Saved. Share it with #OneUnbrokenLine.' }); },
      shareLine: function () { var t = 'I drew one unbroken line with baaskaraa. #bWithMe #OneUnbrokenLine https://baaskaraa.com'; if (navigator.share) { navigator.share({ title: 'One Unbroken Line', text: t }).catch(function () {}); } else if (navigator.clipboard) { navigator.clipboard.writeText(t); self.setState({ lineMsg: 'Copied. Paste it with your saved line.' }); } },
      clearLine: function () { if (self.lineCtx) self.lineCtx.reset(); self.setState({ lineDone: false, lineMsg: 'Touch the paper and draw.' }); },
      copyLabel: this.state.copied ? 'LINK COPIED' : 'COPY LINK',
      copyLink: function () { if (navigator.clipboard) navigator.clipboard.writeText('https://baaskaraa.com'); self.setState({ copied: true }); },
      slides: slides, prevSlide: function () { self.goSlide(self.state.slide - 1); }, nextSlide: function () { self.goSlide(self.state.slide + 1); },
      touchStart: function (e) { self.touchX = e.touches && e.touches[0] ? e.touches[0].clientX : null; },
      touchEnd: function (e) { if (self.touchX == null) return; var x = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX : self.touchX; var d = x - self.touchX; self.touchX = null; if (Math.abs(d) > 40) self.goSlide(self.state.slide + (d < 0 ? 1 : -1)); }, slideNo: 'STAGE ' + SL[cur][1], slideName: SL[cur][2],
      isArt: ch === 'Art', isDigital: ch === 'Digital', isLit: ch === 'Literature',
      chapters: ['Art', 'Digital', 'Literature'].map(function (c) {
        var on = ch === c;
        return { label: c, on: on ? 'true' : 'false', pick: function () { self.setState({ chapter: c, filter: 'All', open: -1 }); },
          style: 'background: none; border: none; border-bottom: 2px solid ' + (on ? '#D4AF37' : 'transparent') + '; color: ' + (on ? '#D4AF37' : '#CFCFC8') + '; font-family: inherit; font-size: 18px; letter-spacing: 3px; text-transform: uppercase; padding: 14px 28px 14px 0; margin-right: 28px; cursor: pointer; min-height: 48px' };
      }),
      digitalWorks: withOpen,
      summary: ["baaskaraa is an Indian artist based in Singapore, working across painting, sculpture, digital art and Tamil poetry.", "Born Baskar in 1974 in Tamil Nadu, India, he trained at the Government College of Arts and Crafts, Chennai, India's oldest art school, graduating with First Class Distinction.", "While still a student, his work entered the collection of the National Gallery of Modern Art, New Delhi.", "In Singapore since 2000, he carried the painter's discipline into the screen, earning a PromaxBDA Global Excellence Award in Los Angeles for his design work at CNA, Mediacorp. He carried it into language too: he has twice been honoured with the Golden Point Award for Tamil Poetry.", "What sets him apart is literature: he is an artist who writes, a prize-winning Tamil poet and short story writer who knows literature from the inside."],
      chs: [{"id": "chapter-1", "no": "I", "years": "1974–1994", "title": "The village", "src": "https://cdn.jsdelivr.net/gh/baaskaraa/baaskaraa-site@main/assets/archive/4015ef5f94e4aaf4b6b1042f7af4c69c-l.webp", "alt": "My Native Land, oil on canvas, 1998", "cap": "My Native Land, oil on canvas, 1998. Victoria Technical Institute, Mahatma Gandhi Birth Centenary Memorial Award.", "rec": "#BK-1998-016", "rl": "#chronology-1974", "paras": ["He was born Baskar in 1974 in Irumbulikkurichi, a village in the Ariyalur district of Tamil Nadu, India.", "The first images he knew were not in books. In the village stands the shrine of his family's deity, the kula deivam: an open-air sanctuary of giant painted horses and elephants, seated guardian warriors and small domed shrines beneath a great tree. Figures larger than a man, painted in full colour, standing in the open.", "The first letters he knew were painted on bicycles. His father, Pon. Kasinathan, ran the village's cycle repair and rental shop and named it after his son: Baskar Cycle Repair Shop. He had a taste for art and entertainment that his trade never asked of him. Whenever new bicycles came in, he sent for a sign-board artist from Jayamkondam to letter the shop's name on every mudguard. The boy watched. Soon customers wanted their own names on their mudguards, and he picked up the brush himself.", "There was no art teacher in the village school, and he never studied art there. He learned by looking, and the village gave him work. Its shops needed sign boards. Its temple festivals, here and in the villages around, needed banners. In 1992 he drew Nandi and Kamadhenu in ink on cotton for the Arulmigu Mariyamman Temple's festival, which is more than a century old. The temple still hangs them every year. In 1993 he painted a whole house on South Street, including its walls, doors, cupboards and pillars, and signed one painting on its wall. Thirty years later it is still there. By his teens Irumbulikkurichi had its own artist, and it knew him by name.", "Language came early too. C. Govindasamy, his Tamil teacher through primary and high school, led the village's Thinkers' Forum. Ragupathy, a poet and social activist who held poetry meetings, set the boy writing poems and essays. At fifteen, in May 1990, he lettered the forum's banner: the centenary of Ambedkar and the poet Bharathidasan, and the felicitation of the Tamil scholar Dr Porko. The painter who would fall into language was already lettering for it.", "At school he won first prizes three years running: for drawing in 1988 and 1989 at the Government High School, Irumbulikkurichi, and for painting in 1990 at the Government Higher Secondary School, Ponparappi. He topped the school's second 10th-standard batch, 1988–89, and his name is still on its honours board. In 1990 he also took a prize for an essay. The writer was already there.", "In the summer of 1991, after the 12th standard, the village trusted him with something larger. Every summer the villagers took the government's cashew forest, more than two thousand acres, on a shared tender for about four months. That year they wanted young, educated hands, and they chose him and four others. He lived there day and night, running the workers, the cash and the share accounts. The forest stayed with him. The great cashew trees and the rough, frightening thorn scrub came back unbidden in his first college paintings, above all in the series from which the National Gallery of Modern Art made its acquisition.", "The road out was not a straight one. Engineering slipped away. Teacher training, a safe road to a job, ended when the institution closed. He had already set his own terms: if he was to teach, he would teach art. In November 1992 he passed the Government Technical Examination, Higher Grade, in freehand outline and model drawing. Then a friend introduced him to a student from the art college at Kumbakonam, and he learned that there was a college for painting alone.", "He prepared at Maiyam, Chennai, with Chandru, and at Manos, Kumbakonam, with N.S. Manohar. Kumbakonam offered him visual communication. He wanted painting, so he waited for Chennai. In 1994, after a three-day entrance examination, he was one of about ninety chosen from more than nine hundred, and he left for the Government College of Arts and Crafts, Chennai.", "The village never left the work. His home there is one of his three studios, and since 2014 Aalam has joined the village's people working in Singapore to the village at home."]}, {"id": "chapter-2", "no": "II", "years": "1994–2000", "title": "Chennai", "src": "/_blob/8185b280f940e5f11f1b28cef88d337f", "alt": "Receiving the painting prize at Gandhi Mandapam, Chennai, 1998", "cap": "Receiving the painting prize at Gandhi Mandapam, Chennai, 2 October 1998.", "rec": "#DOC-1998-01", "rl": "#chronology-1994", "paras": ["In 1994 he entered the Government College of Arts and Crafts, Chennai. Founded in 1850, it is India's oldest art school. The preparatory course took him through drawing, painting, printmaking, visual communication design, textile design, ceramics, photography and sculpture.", "In his first year a watercolour of white daisies sold through the Victoria Technical Institute. It was his first sale, and it gave him the confidence to go on.", "By 1997 he was exhibiting across India. With the Square Group, four young artists at Saga Art Gallery, Chennai, he drew reviews in The Hindu and Dinamani. His work was shown at the 40th National Exhibition of Art in Bangalore, and that year a work of his entered the collection of the National Gallery of Modern Art, New Delhi. A college study trip to Ooty set off the Ooty series: far landscapes, wholly imagined.", "1998 brought three honours. The Victoria Technical Institute's Mahatma Gandhi Birth Centenary Memorial Award, for the oil painting My Native Land. The State Award of the Tamil Nadu Oviya Nunkalai Kuzhu, for Light on Scape Series-1, which The Hindu singled out for its handling of light. Second prize at Gandhi Mandapam, presented in the presence of the Governor and the Chief Minister of Tamil Nadu.", "In 1999 he graduated Bachelor of Fine Arts in Painting, First Class with Distinction, with the Best Outgoing Student Award. The same year he earned a Diploma in Multimedia Design and Presentation, Grade A: the screen was already calling. The degree was conferred in February 2000 under the signature of the Vice-Chancellor of the University of Madras, Dr Porko, whose felicitation banner he had lettered in the village ten years before. He began the Master of Fine Arts, and in May 2000 held his first solo exhibition, A Portfolio of Art Happenings, at Apparao Galleries, Chennai. In October he left for Singapore."]}, {"id": "chapter-3", "no": "III", "years": "2000–2013", "title": "The painter who fell into language", "src": "/_blob/036c7a1032e65d92936861ab67fdf272", "alt": "Baskar receiving the Golden Point Award for Tamil Poetry in 2011 and in 2013", "cap": "Golden Point Award for Tamil Poetry, Singapore: 2011 (left) and 2013 (right), both 3rd Prize.", "rec": "#DOC-2011-01", "rl": "#chronology-2000", "paras": ["In 2000 he landed in Singapore with a painter's hands and no canvas. What he found instead was a language: his own.", "For nearly a decade he worked inside Tamil, building it in pixels and sound for the children of a new country. He drew it, animated it and edited its voice, frame by frame and syllable by syllable. Day after day the language passed through his hands, and something turned. His thoughts stopped arriving as images. They arrived as words.", "So he wrote.", "In 2003 he married Suguna, a poet. Two writers at one table, then twice a month at Kavimaalai and Kavi Solai, the Tamil poetry circles where Singapore's poets read and are judged by each other. It went on for over a decade. The circles became the national stage: the Golden Point Award for Tamil Poetry in 2011, and again in 2013, when Suguna took first prize in the same ceremony. Two poets, one home, one language.", "In 2004 he became a life member of the Association of Singapore Tamil Writers. In 2006 his short story அம்மா தந்தது (Amma Thanthathu, “What Mother Gave”) won an Incentive Prize, presented by Tharman Shanmugaratnam, then Minister for Education, at the ASTW's 30th anniversary Muthamizh Vizha. He served on its committee from 2007 to 2015, and in 2011 sat on the organising committee of the World Tamil Writers Conference, Singapore."]}, {"id": "chapter-4", "no": "IV", "years": "2007–2014", "title": "From the word, the form", "src": "/_blob/533f26fcb5479f2c044ac859332900a4", "alt": "Baskar with dancers and volunteers at the GREY rooftop murals, Maya Dance Theatre, 2013", "cap": "GREY, rooftop murals for Maya Dance Theatre's production GREY, Singai Tamil Sangam, Little India, June 2013. With thanks to the National Arts Council.", "rec": "#PR-2013-01", "rl": "#chronology-2007", "paras": ["Then the words came back to the canvas. Literature stopped only inspiring the work and started entering it directly.", "Bird Sanctum was the first time the public saw it: a Tamil novel turned into nests of real twigs, touring Singapore's national libraries in 2014. Commissioned for Project LAVA by the National Arts Council and the National Library Board, it grew from Ma. Elangkannan's novel Kuruvi Kottam. The twigs for the nest were gathered at MacRitchie Reservoir with the novelist himself. The work travelled to library@chinatown, Ang Mo Kio, Bedok and Jurong East, and on 18 July artist and novelist spoke together at Ang Mo Kio Library.", "The same year he gave form to a poem by Suguna Baskar, Sinegam Theerndha Kaadhal: first as a digital sculpture, then as a painting.", "The work also left the studio. In 2013, for Maya Dance Theatre's production GREY, he and the photographer Charlie Lim made the murals on the rooftop of the Singai Tamil Sangam in Little India, guiding the dancers, residents and students who painted them, with thanks to the National Arts Council. For four nights in June the walls were the stage. The murals have since been painted over; the photographs remain.", "The theatre had called earlier. In 2007 his digital backdrops framed 37 Pearls at the Victoria Theatre, an evening of Tamil theatre and dance by the Singapore Indian Artistes' Association and the Manimaran Dance Group.", "He doesn't illustrate literature. He writes it, and then he builds it."]}, {"id": "chapter-5", "no": "V", "years": "2001–2023", "title": "The same hand, on screen", "src": "/_blob/e3d509517cbfbf36e430ecf65ead61ee", "alt": "PromaxBDA 2015 Global Excellence Award trophy", "cap": "PromaxBDA Global Excellence Award, Bronze, Los Angeles, 2015: Art Direction & Design, Program-Specific Logo, for CNA's Documentary of the Week.", "rec": "#DOC-2015-01", "rl": "#chronology-2001", "paras": ["Alongside the poet, a second discipline was growing: the screen. It began in 2001 with digital creation for Tamil language and culture, for Ministry of Education projects, and it became a profession.", "From November 2008 he was Art and Visual Effects Director for television at Tantra Inc., Singapore: opening titles, trailers and visual effects for television series, art direction and effects for commercials, set design.", "From 2010 to 2014 he worked independently, as a full-time painter, digital freelancer and founder of the RiGHTMiND studio.", "In 2014 he joined Mediacorp as Senior Graphic Designer at CNA, Singapore's international news channel, and stayed nine years, designing motion graphics and branding for the channel. A CNA logo animation is his, from concept to final frame.", "In 2015 that work was recognised in Los Angeles: a PromaxBDA Global Excellence Award, Bronze, in Art Direction & Design, Program-Specific Logo, for CNA's Documentary of the Week, presented at PromaxBDA's annual global conference alongside winners such as CNN and FX. In 2021 Mediacorp honoured him with its Long Service Award.", "The screen never replaced the canvas. It trained the same hand in time, motion and light: the hand that now builds digital sculpture, 3D works and virtual space."]}, {"id": "chapter-6", "no": "VI", "years": "since 2010", "title": "Agam. Puram.", "src": "/_blob/563c3e0a7ae774cc3f929351223b5449", "alt": "Honouring village elders at an Aalam event", "cap": "Aalam: honouring village elders, Irumbulikkurichi people in Singapore, carrying Pongal and village festivals from home.", "rec": "#puram", "rl": "#chronology-2010", "paras": ["In 2010 a second journey began, inward. Agam, the inner path, led him through the yogis and siddhas of Tamil tradition, to Arunachala and the temples of Tamil Nadu, back to the village gods, and to sit with masters in India and Singapore. Vasi Yoga in the Siddha tradition. Hatha Yoga from 2016. Naadham நாதம் from 2018.", "Stillness opened into pure observation: a dialogue with no intention, in which questions arose and answered themselves. In his words: “Stillness opens into observation. A dialogue begins without intention. Questions arise and answer themselves. What remains is the artwork.”", "Puram, the outer path, runs the other way. Few from Irumbulikkurichi had gone far from home. He went to Chennai to study and, at twenty-six, to Singapore for a career. Others from his district came to Singapore to work in construction, among them classmates and younger men who had looked up to him as the village's artist. On 14 January 2014, with his Tamil teacher C. Govindasamy beside him, he brought them together as Aalam, for the village at home: Pongal, village festivals, honouring the elders.", "The line itself is the signature: non-stop, never defined, everything connected and flowing. The Unbroken Line, the line studies and a self-portrait, all of 2020, carry it.", "Now the work turns on literature again. Vinayagar Agaval, after Avvaiyar's verse, has been in the making since a sketch of 3 February 2020. Kavi, a study of Suguna Baskar in gouache and Japanese gold, opens the way to a planned life-size portrait in oil and 24-carat gold."]}],
      recog: [{"region": "India", "items": [{"t": "Work in the national collection, National Gallery of Modern Art, New Delhi, 1997", "h": "#BK-1996-002"}, {"t": "Victoria Technical Institute, Mahatma Gandhi Birth Centenary Memorial Award, 1998", "h": "#DOC-1999-01"}, {"t": "Tamil Nadu State Award, 1998", "h": "#DOC-1998-03"}]}, {"region": "USA", "items": [{"t": "PromaxBDA Global Excellence Award, Bronze, Los Angeles, 2015: Art Direction & Design, for CNA, Mediacorp", "h": "#DOC-2015-01"}]}, {"region": "Singapore", "items": [{"t": "Incentive Prize, Tamil Short Story, Association of Singapore Tamil Writers, 2006", "h": "#chronology-2006"}, {"t": "Golden Point Award for Tamil Poetry, 2011 and 2013", "h": "#DOC-2011-01"}, {"t": "Commissioned by the National Arts Council and the National Library Board: Bird Sanctum, Project LAVA, 2014", "h": "#PR-2014-01"}, {"t": "Mediacorp Long Service Award, 2021", "h": "#DOC-2021-01"}]}],
      openInv: invOf(openWork),
      hasSub: !!(this.subs()[(this.state.active === 'agam' || this.state.active === 'puram') ? 'statement' : this.state.active]),
      subLabel: 'In this section',
      subItems: (function () {
        var g = (self.state.active === 'agam' || self.state.active === 'puram') ? 'statement' : self.state.active, cur = self.state.sub;
        if (g === 'archive' && /^(chronology|catalogue|projects|documents)$/.test(cur)) cur = self.state.archTab;
        return (self.subs()[g] || []).map(function (x) { return { href: '#' + x[0], label: x[1], cur: x[0] === cur }; });
      })(),
      navShift: this.state.navHidden ? 'translateY(-100%)' : 'none', menuCls: this.state.menu ? 'open' : '', menuLabel: this.state.menu ? 'CLOSE' : 'MENU',
      toggleMenu: function () { self.setState({ menu: !self.state.menu, navHidden: false }); }, closeMenu: function () { self.setState({ menu: false }); },
      showNowMore: this.state.nowMore,
      showDigiMore: this.state.digiMore, digiMoreLabel: this.state.digiMore ? 'READ LESS' : 'READ MORE',
      toggleDigiMore: function () { self.setState({ digiMore: !self.state.digiMore }); },
      showLitMore: this.state.litMore, litMoreLabel: this.state.litMore ? 'READ LESS' : 'READ MORE',
      toggleLitMore: function () { self.setState({ litMore: !self.state.litMore }); },
      watchReel: function () { self.setState({ record: true }); setTimeout(function () { var el = BK.$('cna-reel'); if (el) { el.scrollIntoView({ block: 'center' }); var v = el.querySelector('video'); if (v) { try { v.play(); } catch (e) {} } } }, 60); },
      nowMoreLabel: this.state.nowMore ? 'READ LESS' : 'READ MORE',
      toggleNowMore: function () { self.setState({ nowMore: !self.state.nowMore }); },
      chapterPlaying: this.state.chapterPlaying,
      chapterNotPlaying: !this.state.chapterPlaying,
      playChapter: function () { self.setState({ chapterPlaying: true }); },
      studyOpen: this.state.studyOpen,
      openStudy: function (e) { self._studyOpener = e && e.currentTarget; self.setState({ studyOpen: true }); },
      closeStudy: function () { self.setState({ studyOpen: false }); setTimeout(function () { self._studyOpener && self._studyOpener.focus && self._studyOpener.focus(); }, 0); },
      shareMsg: this.state.shareMsg,
      shareNow: function () {
        var url = 'https://www.baaskaraa.com/#journal';
        (function () {
          try {
            if (navigator.share) { return navigator.share({ title: 'RESONANCE — baaskaraa', url: url }); }
            if (navigator.clipboard) { return navigator.clipboard.writeText(url).then(function () { self.setState({ shareMsg: 'Website link copied.' }); }); }
          } catch (e) { if (e && e.name === 'AbortError') return; }
          self.setState({ shareMsg: url });
        })();
      },
      showTeachers: this.state.teachers,
      teachersLabel: this.state.teachers ? 'READ LESS' : 'READ MORE',
      toggleTeachers: function () { self.setState({ teachers: !self.state.teachers }); },
      showRecord: this.state.record,
      recordLabel: this.state.record ? 'HIDE THE FULL RECORD' : 'SEE THE FULL RECORD',
      toggleRecord: function () { self.setState({ record: !self.state.record }); },
      showStory: this.state.story,
      storyLabel: this.state.story ? 'CLOSE THE STORY' : 'READ THE FULL STORY',
      toggleStory: function () { self.setState({ story: !self.state.story }); },
      closeStory: function () { self.setState({ story: false }); setTimeout(function () { var el = BK.$('story-btn'); if (el) el.scrollIntoView({ block: 'center' }); }, 0); },
      closeRecord: function () { self.setState({ record: false }); setTimeout(function () { var el = BK.$('record-btn'); if (el) el.scrollIntoView({ block: 'center' }); }, 0); },
      navItems: navDefs.map(function (it) {
        var on = self.state.active === it[0] || (it[0] === 'statement' && (self.state.active === 'agam' || self.state.active === 'puram'));
        return { href: '#' + it[0], label: it[1], style: on ? 'color: #D4AF37; border-bottom: 1px solid #D4AF37' : 'color: #CFCFC8; border-bottom: 1px solid transparent' };
      }),
      filters: cats.map(function (c) {
        var on = self.state.filter === c;
        return { label: c, pick: function () { self.setState({ filter: c, open: -1, limit: 8 }); }, style: on ? 'background: #D4AF37; color: #1A1A1D; border-color: #D4AF37' : '' };
      }),
      shownWorks: withOpen.slice(0, this.state.limit),
      hasMore: withOpen.length > this.state.limit,
      isEmpty: withOpen.length === 0,
      shownCount: Math.min(this.state.limit, withOpen.length),
      totalCount: withOpen.length,
      showMore: function () { self.setState({ limit: self.state.limit + 8 }); },
      showAll: function () { self.setState({ limit: 999 }); },
      hasOpen: open >= 0 && open < shown.length,
      openWork: openWork,
      closeWork: function () { self.setState({ open: -1 }); },
      nextWork: function () { self.setState({ open: (open + 1) % shown.length }); },
      prevWork: function () { self.setState({ open: (open - 1 + shown.length) % shown.length }); },
      lbBg: '#DED7C8', lbTitleColor: '#1A1510', lbMetaColor: '#5C5346',
      lbImgStyle: 'max-width: min(100%, 720px); max-height: 66vh; object-fit: contain; display: block; background: #fff; box-shadow: 0 0 0 10px #F5F2EC, 0 0 0 11px #C8BFA8, 0 0 0 26px #F5F2EC, 0 0 0 27px #C8BFA8, 0 6px 48px rgba(0,0,0,.28)',
      teachers: [
        { name: 'Alphonso Arul Doss', role: 'Painter. Principal, 1992–1997.' },
        { name: 'R.B. Bhaskaran', role: 'Painter. Principal; Chairman, Lalit Kala Akademi.' },
        { name: 'C. Dakshinamoorthy', role: 'Sculptor. Ceramics.' },
        { name: 'Prof. Chandru Gurusamy', role: 'Sculptor. Painter. Principal.' },
        { name: 'N.S. Manohar', role: 'Watercolour painter. Principal.' },
        { name: 'Pugazhendhi', role: 'Painter. Principal.' }
      ],
      outward: [
        { tag: '2014', title: 'The banyan takes root', line: 'Aalam begins: Irumbulikkurichi people in Singapore, working for the village at home.', src: '/_blob/5646264453546d552ddd2c5bf18ee30b', pos: 'center', fit: 'contain', alt: 'Aalam banyan logo' },
        { tag: 'Pongal', title: 'The harvest, together', line: 'Festivals and village events, carried by volunteers.', src: '/_blob/0a2b51442b9ec16319ebb9103c291f9c', pos: 'center', fit: 'cover', alt: 'Aalam volunteers at the Pongal festival' },
        { tag: 'Elders', title: 'Honouring the roots', line: 'The village thanks those who held it together.', src: '/_blob/563c3e0a7ae774cc3f929351223b5449', pos: 'center', fit: 'cover', alt: 'Honouring village elders at an Aalam event' }
      ],
      journey: [
        { tag: '2010', title: 'Seeking', line: 'The search begins, through the yogis and siddhas of Tamil tradition.', src: '/_blob/7aba3ad9ec4febf2cfc2302c9cd4c53e', pos: 'center', alt: 'Baskar with a teacher' },
        { tag: 'Pilgrimage', title: 'Arunachala', line: 'Tiruvannamalai, and the temples of Tamil Nadu.', src: '/_blob/6e375e8021941f235d2ae0d747ad1097', pos: '60% center', alt: 'Baskar above the Arunachala temple' },
        { tag: 'Roots', title: 'The village gods', line: 'The living worship of home.', src: '/_blob/1928f61d4e0fd07e6b0f338f54e7b4f5', pos: 'center', alt: 'Village shrine during worship' },
        { tag: 'Teachers', title: 'Sitting with masters', line: 'Teachers in India and Singapore.', src: '/_blob/e8ad506928dfc70daffee00724f08441', pos: 'center', alt: 'Baskar with a teacher' },
        { tag: 'Practice', title: 'Vasi Yoga', line: 'Sivananda Gurukulam, in the Siddha tradition.', src: '/_blob/fd5c888c981b43dd843af8e92b84a22c', pos: '30% center', alt: 'Baskar with his Vasi yoga teacher' },
        { tag: '2016', title: 'Hatha Yoga', line: 'Nikam Guruji Yoga Kutir, at the Ramakrishna Mission.', src: '/_blob/3a4b81db4da71976f926d5dd0fbc1134', pos: '65% center', alt: 'Receiving the Hatha Yoga course certificate' }
      ],
      path: [
        { when: 'Month 1', what: 'Studio period begins', color: '#D4AF37', bar: '2px solid #D4AF37' },
        { when: 'Month 12', what: 'First studio viewing', color: '#A8A8A0', bar: '1px solid #3A3A3A' },
        { when: 'Month 18', what: 'Exhibition preparation', color: '#A8A8A0', bar: '1px solid #3A3A3A' },
        { when: 'Month 24', what: 'Public exhibition', color: '#A8A8A0', bar: '1px solid #3A3A3A' }
      ],
      stages: ['Idea', 'Sketch', 'Study', 'Painting', 'Finished'].map(function (l, i) { var on = i <= 1; return { label: l, color: on ? '#8A6D12' : '#9A988F', bar: on ? '2px solid #D4AF37' : '1px solid #C9C7BE' }; }),
      tiers: [
        { name: 'Editions and prints', line: 'Signed, numbered editions. The first way in.' },
        { name: 'Works on paper', line: 'Drawings, studies and watercolours.' },
        { name: 'Canvases', line: 'Paintings up to 120 cm.' },
        { name: 'Large and monumental', line: 'Major canvases and sculpture, by appointment.' }
      ],
      cards: [
        { title: 'Private Collection', line: 'By invitation', body: 'Further works are shown to collectors, curators and galleries by invitation.', cta: 'Request access' },
        { title: 'Founding Patron', line: 'By invitation', body: 'A small circle supporting the studio period. Details are shared in conversation.', cta: 'Request access' },
        { title: 'Commission', line: 'By enquiry', body: 'Painting, sculpture, and work for architecture and public space.', cta: 'Enquire' }
      ],
      joinLabel: this.state.joined ? 'THANK YOU' : 'JOIN',
      join: function (e) { BK.join(e, function () { self.setState({ joined: true }); }); },
      showNext: this.state.nextUnlocked, showNextGate: !this.state.nextUnlocked, nextGateErr: this.state.nextErr,
      unlockNext: function (e) {
        if (e && e.preventDefault) e.preventDefault();
        var v = ((BK.$('nextpass') || {}).value || '').trim().toLowerCase();
        if (v === NEXT_WORD) { self.setState({ nextUnlocked: true, nextErr: false }); }
        else { self.setState({ nextErr: true }); }
      }
    };
  }
}; return Component; })(DCLogic, BK);

  /* ---------- template ---------- */
  var tpl = document.createElement('template');
  var RE = /\{\{\s*([^}]+?)\s*\}\}/g;
  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true; if (path === 'false') return false;
    if (path === 'null') return null; if (/^-?\d+(\.\d+)?$/.test(path)) return +path;
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.'), v = scope[parts[0]];
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  function interp(s, scope) { return asset(s.replace(RE, function (m, p) { var v = lookup(p, scope); return v == null ? '' : String(v); })); }
  function single(s) { var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(s); return m ? m[1] : null; }

  var handlers = [];
  function build(node, scope, parent, svg) {
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (n.nodeType === 3) { parent.appendChild(document.createTextNode(n.nodeValue.indexOf('{{') < 0 ? n.nodeValue : interp(n.nodeValue, scope))); continue; }
      if (n.nodeType !== 1) continue;
      var tag = n.localName;
      if (tag === 'sc-for') {
        var list = lookup(single(n.getAttribute('list')) || '', scope) || [], as = n.getAttribute('as') || 'item';
        for (var j = 0; j < list.length; j++) { var s2 = Object.create(scope); s2[as] = list[j]; s2.index = j; build(n, s2, parent, svg); }
        continue;
      }
      if (tag === 'sc-if') { if (lookup(single(n.getAttribute('value')) || 'false', scope)) build(n, scope, parent, svg); continue; }
      var isSvg = svg || tag === 'svg';
      var el = isSvg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
      var ev = [];
      for (var a = 0; a < n.attributes.length; a++) {
        var at = n.attributes[a], name = at.name, val = at.value;
        if (name.indexOf('hint-') === 0) continue;
        var one = single(val);
        if (/^on[a-z]+$/.test(name) && one) { var fn = lookup(one, scope); if (typeof fn === 'function') { handlers.push(fn); ev.push(name.slice(2) + ':' + (handlers.length - 1)); } continue; }
        if (one) {
          var v = lookup(one, scope);
          if (!/^(aria-|data-)/.test(name) && (v === false || v == null)) continue;
          val = v === true ? (/^(aria-|data-)/.test(name) ? 'true' : '') : asset(String(v));
        } else if (val.indexOf('{{') >= 0) val = interp(val, scope);
        else if (val.indexOf('/_blob/') >= 0) val = asset(val);
        el.setAttribute(name, val);
      }
      if (ev.length) el.setAttribute('data-bk-ev', ev.join(' '));
      if (tag === 'video' && el.hasAttribute('muted')) el.muted = true;
      build(tag === 'template' ? n.content : n, scope, el, isSvg && tag !== 'foreignObject');
      parent.appendChild(el);
    }
  }

  function render() {
    if (!comp) return;
    var vals = comp.renderVals(), scope = Object.create(comp.state);
    for (var k in vals) scope[k] = vals[k];
    handlers = [];
    var next = document.createElement('div');
    build(tpl.content, scope, next, false);
    morphdom(mountEl, next, {
      childrenOnly: true,
      onBeforeElUpdated: function (from, to) {
        if (from.localName === 'canvas') return false;
        if (from.hasAttribute('data-bk-keep')) return false;   /* filled by its own code (archive view) */
        if ((from.localName === 'input' || from.localName === 'textarea' || from.localName === 'select') && !to.hasAttribute('value')) {
          for (var i = 0; i < to.attributes.length; i++) if (from.getAttribute(to.attributes[i].name) !== to.attributes[i].value) from.setAttribute(to.attributes[i].name, to.attributes[i].value);
          return false;
        }
        if (from.localName === 'video' && from.getAttribute('src') === to.getAttribute('src')) {
          for (var j = 0; j < to.attributes.length; j++) if (from.getAttribute(to.attributes[j].name) !== to.attributes[j].value) from.setAttribute(to.attributes[j].name, to.attributes[j].value);
          return false;
        }
        return true;
      }
    });
    if (root) ARCHIVE.mount(root);
    if (BK.nav) BK.nav.update();
    var hs = mountEl.querySelectorAll('[data-bk-ev]');
    for (var i = 0; i < hs.length; i++) {
      var spec = hs[i].getAttribute('data-bk-ev').split(' ');
      for (var x = 0; x < spec.length; x++) { var p = spec[x].split(':'); hs[i]['on' + p[0]] = handlers[+p[1]]; }
    }
  }

  /* ---------- baaskaraa navigation context (public journey only) ---------- */
  var NAV_KEYS = ['story','record','chapter','filter','limit','awCh','awFilter','awLimit','awOpen','open','nowMore','teachers','digiMore','litMore','archTab','egOpen'];
  function navComponentState() {
    var out = {}; NAV_KEYS.forEach(function(k){ if(comp && comp.state[k] !== undefined) out[k]=JSON.parse(JSON.stringify(comp.state[k])); }); return out;
  }
  function navRestore(s,done) {
    NAV_KEYS.forEach(function(k){ if(s.component && Object.prototype.hasOwnProperty.call(s.component,k)) comp.state[k]=s.component[k]; });
    // Restore underlying controls before the archived list / viewer and scroll.
    comp.state.menu=false; comp.state.navHidden=false;
    render();
    ARCHIVE.navRestore(s.archive,done);
  }
  function mountNavigation() {
    BK.nav=createBKNavigation({
      root:root,mount:mountEl,logo:BASE+'favicon/icon-192.png',
      publicPaths:['/','/preview','/now','/the-artist','/artworks','/awaken','/archive','/engage','/live','/statement'],
      getComponentState:navComponentState,getArchiveState:ARCHIVE.navSnapshot,archiveContext:ARCHIVE.navContext,
      restoreState:navRestore,language:function(){return (comp.state&&comp.state.lang)||document.documentElement.lang||'en';},
      isIntro:function(){return comp.state.intro==='on';},
      go:function(which){
        if(which==='home'){if(page==='home'){try{history.replaceState(history.state,'',location.pathname+location.search+'#top');}catch(e){}window.scrollTo({top:0,behavior:'smooth'});}else location.href=homeUrl;return;}
        if(which==='top'){window.scrollTo({top:0,behavior:'smooth'});return;}
        go('journal');
      }
    });
    return BK.nav.restorePending();
  }

  /* ---------- links: in-page anchors, home, sub-pages ---------- */
  function pageUrl(p) { return p === 'home' ? homeUrl : '/' + p; }
  function go(id) {
    var el = BK.$(id), r = null;
    /* addresses that need something opened first (a story chapter, an Artworks tab) */
    if ((!el || !BK.visible(el)) && comp && comp.reveal) r = comp.reveal(id);
    if (r) {
      var sec = BK.$(r.sec);
      if (sec && BK.visible(sec)) {
        setTimeout(function () { var t = BK.$(r.to); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + id); } catch (e) {} }, 90);
        return true;
      }
      location.href = pageUrl(SECTION_PAGE[r.sec] || 'home') + '#' + id; return true;
    }
    if (!el) return false;
    if (BK.visible(el)) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + id); } catch (e) {} return true; }
    var sec = el.closest('section'), p = SECTION_PAGE[sec ? sec.id : id] || 'home';
    location.href = pageUrl(p) + (sec && sec.id === id && PAGES[p] && PAGES[p][0] === id ? '' : '#' + id);
    return true;
  }
  function onClick(e) {
    var t0 = e.composedPath ? e.composedPath()[0] : e.target;
    var tr = t0 && t0.closest ? t0.closest('[data-bk-track],[data-bk-who]') : null;
    if (tr) {
      if (tr.hasAttribute('data-bk-who')) { BK.track('who', tr.getAttribute('data-bk-who')); var w = tr.parentNode; if (w) w.textContent = 'Thank you.'; return; }
      BK.track('download', tr.getAttribute('data-bk-track'));
    }
    var a = t0;
    a = a && a.closest ? a.closest('a[href]') : null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = a.getAttribute('href');
    if (h === '#top' || h === '#') {
      e.preventDefault();
      if (a.hasAttribute('data-bk-home') && page !== 'home') { location.href = homeUrl; return; }
      window.scrollTo({ top: 0, behavior: 'smooth' }); return;
    }
    if (h === '/' || h === homeUrl) { e.preventDefault(); if (page === 'home') window.scrollTo({ top: 0, behavior: 'smooth' }); else location.href = homeUrl; return; }
    if (h.charAt(0) === '#') {
      var id = decodeURIComponent(h.slice(1));
      /* archive addresses (#BK-…, #PR-…, #DOC-…, #chronology-YYYY, #catalogue …) open their record from anywhere */
      if (ARCHIVE.handles(id)) { e.preventDefault(); if (!ARCHIVE.route(id)) location.href = pageUrl('archive') + '#' + id; return; }
      if (go(id)) e.preventDefault();
    }
  }
  function arrive() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    if (ARCHIVE.handles(id)) { if (!ARCHIVE.route(id)) location.replace(pageUrl('archive') + '#' + id); return; }
    var el = BK.$(id);
    if (el && BK.visible(el)) el.scrollIntoView({ block: 'start' }); else go(id);
  }

  /* ---------- Squarespace page: take the whole page (not inside the editor) ---------- */
  var PAGE_CSS = 'html{scroll-behavior:smooth}html,body{background:#1A1A1D!important;margin:0}' +
    'body.bk-site>*:not(#bk-app):not(script):not(style):not(link){display:none!important}' +
    '#bk-app{display:block;position:relative;width:100%;min-height:100vh;background:#1A1A1D;color:#F5F5F0;font-family:Montserrat,system-ui,sans-serif}';

  function mount() {
    host = document.getElementById('bk-app');
    if (!host && me && me.parentNode) {   /* loader can be just the script tag, with data-page / data-home on it */
      host = document.createElement('div'); host.id = 'bk-app';
      ['data-page', 'data-home'].forEach(function (k) { if (me.hasAttribute(k)) host.setAttribute(k, me.getAttribute(k)); });
      me.parentNode.insertBefore(host, me);
    }
    if (!host) return;
    /* the page's own address decides which sections show (/now, /the-artist …); otherwise data-page; otherwise home */
    var slug = (location.pathname.replace(/\/+$/, '').split('/').pop() || '').toLowerCase();
    page = (slug in PAGES && slug !== 'home') ? slug : (host.getAttribute('data-page') || 'home'); if (!(page in PAGES)) page = 'home';
    homeUrl = host.getAttribute('data-home') || HOME;
    var inEditor = window.top !== window.self || /\/config(\/|$)/.test(location.pathname) || document.body.classList.contains('sqs-edit-mode');
    if (!document.querySelector('link[data-bk-fonts]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = FONTS; l.setAttribute('data-bk-fonts', ''); document.head.appendChild(l); }
    var st = document.createElement('style'); st.textContent = PAGE_CSS; document.head.appendChild(st);
    if (!inEditor) { document.body.classList.add('bk-site'); if (host.parentNode !== document.body) document.body.appendChild(host); }
    root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var css = document.createElement('style');
    var hide = PAGES[page] ? 'section[id]:not(' + PAGES[page].map(function (s) { return '#' + s; }).join(',') + '){display:none!important}' : '';
    css.textContent = CSS + '\n' + hide + '\nsection[id],[id]{scroll-margin-top:124px}';
    root.appendChild(css);
    mountEl = document.createElement('div'); mountEl.className = 'bk-root'; root.appendChild(mountEl);
    tpl.innerHTML = TEMPLATE;
    root.addEventListener('click', onClick);
    comp = new Component({});
    render();
    if (comp.componentDidMount) comp.componentDidMount();
    var navRestored = mountNavigation();
    if (!navRestored && location.hash.length > 1) setTimeout(arrive, 400);
    window.addEventListener('hashchange', function () { if (!BK.nav || !BK.nav.isRestoring()) arrive(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
