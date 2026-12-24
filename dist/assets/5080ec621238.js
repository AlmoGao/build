import{eg as e,ee as t,ef as i}from"./5080ec62.js";import{a as r}from"./5080ec621224.js";import"./5080ec621239.js";import"./5080ec622.js";import"./5080ec623.js";import"./5080ec621223.js";import"./5080ec621226.js";import"./5080ec62984.js";import"./5080ec621227.js";import"./5080ec621228.js";import"./5080ec621232.js";const o=e`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let c=class extends t{render(){return i`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};c.styles=o,c=function(e,t,i,r){var o,c=arguments.length,s=c<3?t:null===r?r=Object.getOwnPropertyDescriptor(t,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,i,r);else for(var l=e.length-1;l>=0;l--)(o=e[l])&&(s=(c<3?o(s):c>3?o(t,i,s):o(t,i))||s);return c>3&&s&&Object.defineProperty(t,i,s),s}([r("w3m-transactions-view")],c);export{c as W3mTransactionsView};
