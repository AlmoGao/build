import{eg as t,ee as e,ef as i}from"./640c7af3.js";import{a as r}from"./640c7af31323.js";import"./640c7af31338.js";import"./640c7af32.js";import"./640c7af33.js";import"./640c7af31322.js";import"./640c7af31325.js";import"./640c7af3985.js";import"./640c7af31326.js";import"./640c7af31327.js";import"./640c7af31331.js";const o=t`
  :host > wui-flex:first-child {
    height: 500px;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: none;
  }

  :host > wui-flex:first-child::-webkit-scrollbar {
    display: none;
  }
`;let c=class extends e{render(){return i`
      <wui-flex flexDirection="column" .padding=${["0","3","3","3"]} gap="3">
        <w3m-activity-list page="activity"></w3m-activity-list>
      </wui-flex>
    `}};c.styles=o,c=function(t,e,i,r){var o,c=arguments.length,s=c<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,i):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(t,e,i,r);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(s=(c<3?o(s):c>3?o(e,i,s):o(e,i))||s);return c>3&&s&&Object.defineProperty(e,i,s),s}([r("w3m-transactions-view")],c);export{c as W3mTransactionsView};
