import{eb as t,e9 as e,ea as i}from"./cd8397ab.js";import{a as r}from"./cd8397ab1160.js";import"./cd8397ab1175.js";import"./cd8397ab2.js";import"./cd8397ab3.js";import"./cd8397ab1159.js";import"./cd8397ab1162.js";import"./cd8397ab929.js";import"./cd8397ab1163.js";import"./cd8397ab1164.js";import"./cd8397ab1168.js";const o=t`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let a=class extends e{render(){return i`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};a.styles=o,a=function(t,e,i,r){var o,a=arguments.length,c=a<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)c=Reflect.decorate(t,e,i,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(c=(a<3?o(c):a>3?o(e,i,c):o(e,i))||c);return a>3&&c&&Object.defineProperty(e,i,c),c}([r("w3m-transactions-view")],a);export{a as W3mTransactionsView};
