import{eb as e,e9 as t,ea as i}from"./8f4ae872.js";import{a as r}from"./8f4ae8721160.js";import"./8f4ae8721175.js";import"./8f4ae8722.js";import"./8f4ae8723.js";import"./8f4ae8721159.js";import"./8f4ae8721162.js";import"./8f4ae872929.js";import"./8f4ae8721163.js";import"./8f4ae8721164.js";import"./8f4ae8721168.js";const o=e`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let a=class extends t{render(){return i`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};a.styles=o,a=function(e,t,i,r){var o,a=arguments.length,s=a<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var f=e.length-1;f>=0;f--)(o=e[f])&&(s=(a<3?o(s):a>3?o(t,i,s):o(t,i))||s);return a>3&&s&&Object.defineProperty(t,i,s),s}([r("w3m-transactions-view")],a);export{a as W3mTransactionsView};
