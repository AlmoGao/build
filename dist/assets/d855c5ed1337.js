import{eg as e,ee as t,ef as i}from"./d855c5ed.js";import{a as r}from"./d855c5ed1323.js";import"./d855c5ed1338.js";import"./d855c5ed2.js";import"./d855c5ed3.js";import"./d855c5ed1322.js";import"./d855c5ed1325.js";import"./d855c5ed985.js";import"./d855c5ed1326.js";import"./d855c5ed1327.js";import"./d855c5ed1331.js";const o=e`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let d=class extends t{render(){return i`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};d.styles=o,d=function(e,t,i,r){var o,d=arguments.length,c=d<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)c=Reflect.decorate(e,t,i,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(c=(d<3?o(c):d>3?o(t,i,c):o(t,i))||c);return d>3&&c&&Object.defineProperty(t,i,c),c}([r("w3m-transactions-view")],d);export{d as W3mTransactionsView};
