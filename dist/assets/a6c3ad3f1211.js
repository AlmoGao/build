import{ea as e,e8 as t,e9 as r}from"./a6c3ad3f.js";import{n as a}from"./a6c3ad3f1203.js";import{o as i}from"./a6c3ad3f969.js";import{r as o,a as s}from"./a6c3ad3f1204.js";import"./a6c3ad3f1209.js";const l=e`
  :host {
    position: relative;
    display: inline-block;
    width: 100%;
  }
`;var d=function(e,t,r,a){var i,o=arguments.length,s=o<3?t:null===a?a=Object.getOwnPropertyDescriptor(t,r):a;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)s=Reflect.decorate(e,t,r,a);else for(var l=e.length-1;l>=0;l--)(i=e[l])&&(s=(o<3?i(s):o>3?i(t,r,s):i(t,r))||s);return o>3&&s&&Object.defineProperty(t,r,s),s};let p=class extends t{constructor(){super(...arguments),this.disabled=!1}render(){return r`
      <wui-input-text
        type="email"
        placeholder="Email"
        icon="mail"
        size="lg"
        .disabled=${this.disabled}
        .value=${this.value}
        data-testid="wui-email-input"
        tabIdx=${i(this.tabIdx)}
      ></wui-input-text>
      ${this.templateError()}
    `}templateError(){return this.errorMessage?r`<wui-text variant="sm-regular" color="error">${this.errorMessage}</wui-text>`:null}};p.styles=[o,l],d([a()],p.prototype,"errorMessage",void 0),d([a({type:Boolean})],p.prototype,"disabled",void 0),d([a()],p.prototype,"value",void 0),d([a()],p.prototype,"tabIdx",void 0),p=d([s("wui-email-input")],p);
