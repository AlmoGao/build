import{eg as t,ee as e,ef as f}from"./44c2f3fa.js";import{a as i}from"./44c2f3fa1323.js";import"./44c2f3fa1338.js";import"./44c2f3fa2.js";import"./44c2f3fa3.js";import"./44c2f3fa1322.js";import"./44c2f3fa1325.js";import"./44c2f3fa985.js";import"./44c2f3fa1326.js";import"./44c2f3fa1327.js";import"./44c2f3fa1331.js";const r=t`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let o=class extends e{render(){return f`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};o.styles=r,o=function(t,e,f,i){var r,o=arguments.length,c=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,f):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)c=Reflect.decorate(t,e,f,i);else for(var s=t.length-1;s>=0;s--)(r=t[s])&&(c=(o<3?r(c):o>3?r(e,f,c):r(e,f))||c);return o>3&&c&&Object.defineProperty(e,f,c),c}([i("w3m-transactions-view")],o);export{o as W3mTransactionsView};
