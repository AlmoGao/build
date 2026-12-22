import{ea as t,e8 as e,e9 as b}from"./857fbbbb.js";import{a as i}from"./857fbbbb1223.js";import"./857fbbbb1238.js";import"./857fbbbb2.js";import"./857fbbbb3.js";import"./857fbbbb1222.js";import"./857fbbbb1225.js";import"./857fbbbb984.js";import"./857fbbbb1226.js";import"./857fbbbb1227.js";import"./857fbbbb1231.js";const r=t`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let o=class extends e{render(){return b`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};o.styles=r,o=function(t,e,b,i){var r,o=arguments.length,s=o<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,b):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,b,i);else for(var f=t.length-1;f>=0;f--)(r=t[f])&&(s=(o<3?r(s):o>3?r(e,b,s):r(e,b))||s);return o>3&&s&&Object.defineProperty(e,b,s),s}([i("w3m-transactions-view")],o);export{o as W3mTransactionsView};
