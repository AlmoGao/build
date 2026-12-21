import{ea as t,e8 as e,e9 as i}from"./56ab887c.js";import{a as r}from"./56ab887c1223.js";import"./56ab887c1238.js";import"./56ab887c2.js";import"./56ab887c3.js";import"./56ab887c1222.js";import"./56ab887c1225.js";import"./56ab887c984.js";import"./56ab887c1226.js";import"./56ab887c1227.js";import"./56ab887c1231.js";const o=t`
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
