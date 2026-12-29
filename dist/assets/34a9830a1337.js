import{eg as t,ee as e,ef as a}from"./34a9830a.js";import{a as i}from"./34a9830a1323.js";import"./34a9830a1338.js";import"./34a9830a2.js";import"./34a9830a3.js";import"./34a9830a1322.js";import"./34a9830a1325.js";import"./34a9830a985.js";import"./34a9830a1326.js";import"./34a9830a1327.js";import"./34a9830a1331.js";const r=t`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let o=class extends e{render(){return a`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};o.styles=r,o=function(t,e,a,i){var r,o=arguments.length,s=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,a):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,a,i);else for(var l=t.length-1;l>=0;l--)(r=t[l])&&(s=(o<3?r(s):o>3?r(e,a,s):r(e,a))||s);return o>3&&s&&Object.defineProperty(e,a,s),s}([i("w3m-transactions-view")],o);export{o as W3mTransactionsView};
