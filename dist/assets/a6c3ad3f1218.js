import{ea as t,e8 as e,e9 as a}from"./a6c3ad3f.js";import{a as i}from"./a6c3ad3f1204.js";import"./a6c3ad3f1219.js";import"./a6c3ad3f2.js";import"./a6c3ad3f3.js";import"./a6c3ad3f1203.js";import"./a6c3ad3f1206.js";import"./a6c3ad3f969.js";import"./a6c3ad3f1207.js";import"./a6c3ad3f1208.js";import"./a6c3ad3f1212.js";const r=t`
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
    `}};o.styles=r,o=function(t,e,a,i){var r,o=arguments.length,c=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,a):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)c=Reflect.decorate(t,e,a,i);else for(var s=t.length-1;s>=0;s--)(r=t[s])&&(c=(o<3?r(c):o>3?r(e,a,c):r(e,a))||c);return o>3&&c&&Object.defineProperty(e,a,c),c}([i("w3m-transactions-view")],o);export{o as W3mTransactionsView};
