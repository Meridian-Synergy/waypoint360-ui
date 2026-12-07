import{d as be,H as we,e as v,q as fe,t as y,g as M,f as g,n as J,B as re,I as ye,J as xe,F as he,k as ge,D as ke,h as E,j as k,y as Ee,o as b}from"./iframe-CwflThif.js";import{_ as Ve}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";function Q(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}function Y(e,a){const t=Q(e),d=t.replace(/ /g,"");return a.every(i=>t.includes(i)||d.includes(i))}function Te(e,a,t){const d=Q(e.label);if(Y(e.label,t))return d.startsWith(a)?{score:0}:d.split(" ").some(l=>l.startsWith(t[0]))?{score:1}:{score:2};if(e.hint&&Y(e.hint,t))return{score:3};const i=e.keywords?.find(l=>Y(l,t));return i?{score:4,via:i}:null}function Ae(e,a){const t=Q(a);if(!t)return e.map(i=>({option:i}));const d=t.split(" ");return e.map((i,l)=>({option:i,index:l,r:Te(i,t,d)})).filter(i=>i.r!==null).sort((i,l)=>i.r.score-l.r.score||i.index-l.index).map(({option:i,r:l})=>l.via?{option:i,via:l.via}:{option:i})}const Me={key:0,class:"wp-combobox__req"},Ce={class:"wp-combobox__control"},_e=["aria-expanded","aria-activedescendant","aria-required","aria-invalid","aria-describedby","value","placeholder","disabled"],Be=["disabled"],De=["aria-label"],He=["id","aria-selected","aria-disabled","onMousemove","onClick"],qe={class:"wp-combobox__option-label"},Se={key:0,class:"wp-combobox__option-hint"},Re={key:1,class:"wp-combobox__option-hint"},Ie={key:0,class:"wp-combobox__empty",role:"presentation"},Pe={key:1,class:"wp-combobox__more",role:"presentation"},z=be({__name:"WpCombobox",props:{modelValue:{default:""},options:{},label:{default:""},placeholder:{default:""},hint:{default:""},error:{default:""},disabled:{type:Boolean,default:!1},required:{type:Boolean,default:!1},noResultsText:{default:"Aucun résultat"},viaText:{default:"aussi appelé"},maxResults:{default:100}},emits:["update:modelValue"],setup(e,{emit:a}){const t=e,d=a,l=`wp-combobox-${ke()}`,X=`${l}-list`,L=`${l}-note`,Z=E(null),C=E(null),p=E(!1),w=E(""),h=E(!1),u=E(-1),le=k(()=>t.options.find(n=>n.value===t.modelValue)??null),ee=k(()=>le.value?.label??"");we(ee,n=>{h.value||(w.value=n)},{immediate:!0});const ae=k(()=>Ae(t.options,h.value?w.value:"")),m=k(()=>ae.value.slice(0,t.maxResults)),se=k(()=>ae.value.length>m.value.length),$=n=>`${l}-opt-${n}`,ue=k(()=>p.value&&u.value>=0?$(u.value):void 0);function U(n,c){const s=m.value.length;for(let V=0,T=n;V<s;V++,T=(T+c+s)%s)if(!m.value[T].option.disabled)return T;return-1}function j(){Ee(()=>{C.value?.querySelector(`#${CSS.escape($(u.value))}`)?.scrollIntoView?.({block:"nearest"})})}function G(){if(t.disabled||p.value)return;p.value=!0;const n=m.value.findIndex(c=>c.option.value===t.modelValue);u.value=n>=0?n:U(0,1),j()}function _(){p.value=!1,u.value=-1}function te(n){n.disabled||(h.value=!1,w.value=n.label,_(),n.value!==t.modelValue&&d("update:modelValue",n.value))}function ne(){_(),h.value&&!w.value.trim()&&!t.required&&t.modelValue&&d("update:modelValue",""),h.value=!1,w.value=ee.value}function ce(n){w.value=n.target.value,h.value=!0,p.value=!0,u.value=U(0,1),j()}function oe(n){if(!p.value){G();return}if(!m.value.length)return;const c=u.value<0?n===1?0:m.value.length-1:u.value+n;u.value=U((c+m.value.length)%m.value.length,n),j()}function de(n){switch(n.key){case"ArrowDown":n.preventDefault(),oe(1);break;case"ArrowUp":n.preventDefault(),oe(-1);break;case"Enter":p.value&&u.value>=0&&(n.preventDefault(),te(m.value[u.value].option));break;case"Escape":p.value?(n.preventDefault(),_()):w.value&&(n.preventDefault(),w.value="",h.value=!0);break;case"Tab":ne();break}}function pe(n){C.value&&n.relatedTarget instanceof Node&&C.value.contains(n.relatedTarget)||ne()}function me(){t.disabled||(p.value?_():(Z.value?.focus(),G()))}const ve=k(()=>t.error||t.hint?L:void 0);return(n,c)=>(b(),v("div",{class:J(["wp-combobox",{"wp-combobox--disabled":e.disabled}])},[e.label?(b(),v("label",{key:0,for:l,class:"wp-combobox__label"},[fe(y(e.label),1),e.required?(b(),v("span",Me," *")):M("",!0)])):M("",!0),g("div",Ce,[g("input",{id:l,ref_key:"input",ref:Z,class:J(["wp-combobox__input",{"wp-combobox__input--error":e.error}]),type:"text",role:"combobox",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-autocomplete":"list","aria-expanded":p.value,"aria-controls":X,"aria-activedescendant":ue.value,"aria-required":e.required||void 0,"aria-invalid":e.error?!0:void 0,"aria-describedby":ve.value,value:w.value,placeholder:e.placeholder,disabled:e.disabled,onInput:ce,onKeydown:de,onClick:G,onBlur:pe},null,42,_e),g("button",{type:"button",class:"wp-combobox__toggle",tabindex:"-1","aria-hidden":"true",disabled:e.disabled,onMousedown:c[0]||(c[0]=re(()=>{},["prevent"])),onClick:me},[...c[2]||(c[2]=[g("svg",{width:"14",height:"14",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[g("path",{d:"M5 7.5 10 12.5 15 7.5",stroke:"currentColor","stroke-width":"1.75","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])],40,Be),ye(g("ul",{id:X,ref_key:"list",ref:C,class:"wp-combobox__list",role:"listbox","aria-label":e.label||void 0,onMousedown:c[1]||(c[1]=re(()=>{},["prevent"]))},[(b(!0),v(he,null,ge(m.value,(s,V)=>(b(),v("li",{id:$(V),key:s.option.value,role:"option","aria-selected":s.option.value===e.modelValue,"aria-disabled":s.option.disabled||void 0,class:J(["wp-combobox__option",{"wp-combobox__option--active":V===u.value,"wp-combobox__option--selected":s.option.value===e.modelValue,"wp-combobox__option--disabled":s.option.disabled}]),onMousemove:T=>u.value=V,onClick:T=>te(s.option)},[g("span",qe,y(s.option.label),1),s.via?(b(),v("span",Se,y(e.viaText)+" « "+y(s.via)+" »",1)):s.option.hint?(b(),v("span",Re,y(s.option.hint),1)):M("",!0)],42,He))),128)),m.value.length?se.value?(b(),v("li",Pe,"…")):M("",!0):(b(),v("li",Ie,y(e.noResultsText),1))],40,De),[[xe,p.value]])]),e.error?(b(),v("span",{key:1,id:L,class:"wp-combobox__error"},y(e.error),1)):e.hint?(b(),v("span",{key:2,id:L,class:"wp-combobox__hint"},y(e.hint),1)):M("",!0)],2))}}),ie=Ve(z,[["__scopeId","data-v-c38e6ceb"]]);z.__docgenInfo=Object.assign({displayName:z.name??z.__name},{exportName:"default",displayName:"WpCombobox",description:"",tags:{},props:[{name:"modelValue",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"options",required:!0,type:{name:"Array",elements:[{name:"WpComboboxOption"}]}},{name:"label",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"placeholder",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"hint",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"error",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"required",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"noResultsText",description:"Shown when nothing matches the typed text.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Aucun résultat'"}},{name:"viaText",description:'Prefix shown before the keyword that matched (e.g. "also known as").',required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'aussi appelé'"}},{name:"maxResults",description:"Most options rendered at once; the user narrows the list by typing.",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"100"}}],events:[{name:"update:modelValue",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpCombobox/WpCombobox.vue"]});const{expect:o,userEvent:r,waitFor:Fe,within:x}=__STORYBOOK_MODULE_TEST__,We=[{value:"agras",label:"Agras T40"},{value:"air3",label:"Air 3"},{value:"m4d",label:"Matrice 4D",keywords:["M4D"]},{value:"m4e",label:"Matrice 4E",keywords:["M4E","Matrice 4 Enterprise"]},{value:"m4t",label:"Matrice 4T"},{value:"m400",label:"Matrice 400",keywords:["M400","Matrice 400 RTK"]},{value:"mini4",label:"Mini 4 Pro",keywords:["Mini Pro 4"]},{value:"mini5",label:"Mini 5 Pro",keywords:["Mini Pro 5"]},{value:"p4",label:"Phantom 4",keywords:["P4"]},{value:"p4rtk",label:"Phantom 4 RTK",keywords:["P4 RTK"]},{value:"old",label:"Phantom 3 Advanced",disabled:!0}],ze={title:"Components/WpCombobox",component:ie,tags:["autodocs"],args:{label:"Modèle",placeholder:"Tapez le début du nom…",options:We,required:!1,disabled:!1},parameters:{a11y:{test:"error"},docs:{description:{component:"Searchable single choice (WAI-ARIA APG Combobox, list autocomplete). Typing filters on every word, in any order, ignoring accents and case, and on `keywords` (aliases): the matching alias is shown under the option. Arrow keys, Enter, Escape. The value is always one of the options."}}},render:e=>({components:{WpCombobox:ie},setup(){const a=E(e.modelValue??"");return{args:e,value:a}},template:'<div style="max-width: 360px; min-height: 380px"><WpCombobox v-bind="args" v-model="value" /><p data-testid="value" style="margin-top: 12px; font-size: 12px">valeur : {{ value || "(vide)" }}</p></div>'})},f=e=>x(e).getByRole("combobox"),A=e=>x(e).getByTestId("value"),B={},D={args:{modelValue:"m4e"}},H={play:async({canvasElement:e})=>{const a=f(e);await r.type(a,"mat 4");const t=x(e).getByRole("listbox");await Fe(()=>o(x(t).getAllByRole("option").map(d=>d.querySelector(".wp-combobox__option-label")?.textContent)).toEqual(["Matrice 4D","Matrice 4E","Matrice 4T","Matrice 400"])),await o(a).toHaveAttribute("aria-expanded","true")}},q={play:async({canvasElement:e})=>{const a=f(e);await r.type(a,"m400");const t=await x(e).findByRole("option",{name:/Matrice 400/});await o(t).toHaveTextContent("aussi appelé « M400 »"),await r.keyboard("{Enter}"),await o(A(e)).toHaveTextContent("valeur : m400"),await o(a).toHaveValue("Matrice 400"),await o(a).toHaveAttribute("aria-expanded","false")}},S={play:async({canvasElement:e})=>{const a=f(e);await r.click(a),await r.keyboard("{Escape}"),await o(a).toHaveAttribute("aria-expanded","false"),await r.keyboard("{ArrowDown}"),await o(a).toHaveAttribute("aria-expanded","true"),await r.keyboard("{ArrowDown}{ArrowDown}");const t=a.getAttribute("aria-activedescendant");await o(t).toBeTruthy(),await o(e.ownerDocument.getElementById(t)).toHaveTextContent("Matrice 4D"),await r.keyboard("{Enter}"),await o(A(e)).toHaveTextContent("valeur : m4d")}},R={play:async({canvasElement:e})=>{const a=f(e);await r.type(a,"phantom"),await r.keyboard("{ArrowUp}");const t=e.ownerDocument.getElementById(a.getAttribute("aria-activedescendant"));await o(t).toHaveTextContent("Phantom 4 RTK")}},I={args:{modelValue:"air3"},play:async({canvasElement:e})=>{const a=f(e);await r.clear(a),await r.type(a,"xyz"),await o(x(e).getByText("Aucun résultat")).toBeVisible(),await r.tab(),await o(a).toHaveValue("Air 3"),await o(A(e)).toHaveTextContent("valeur : air3")}},P={args:{modelValue:"air3"},play:async({canvasElement:e})=>{const a=f(e);await r.clear(a),await r.tab(),await o(A(e)).toHaveTextContent("valeur : (vide)")}},F={args:{modelValue:"air3",required:!0},play:async({canvasElement:e})=>{const a=f(e);await r.clear(a),await r.tab(),await o(A(e)).toHaveTextContent("valeur : air3"),await o(a).toHaveValue("Air 3")}},W={play:async({canvasElement:e})=>{const a=f(e);await r.type(a,"mini"),await r.click(await x(e).findByRole("option",{name:/Mini 5 Pro/})),await o(A(e)).toHaveTextContent("valeur : mini5"),await o(a).toHaveFocus()}},O={args:{error:"Modèle obligatoire",required:!0}},K={args:{disabled:!0,modelValue:"m4t"}},N={parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-surface: #18223a; --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>'})],play:async({canvasElement:e})=>{await r.type(f(e),"mat"),await o(x(e).getByRole("listbox")).toBeVisible()}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:"{}",...B.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'm4e'
  }
}`,...D.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.type(input, 'mat 4');
    const list = within(canvasElement).getByRole('listbox');
    await waitFor(() => expect(within(list).getAllByRole('option').map(o => o.querySelector('.wp-combobox__option-label')?.textContent)).toEqual(['Matrice 4D', 'Matrice 4E', 'Matrice 4T', 'Matrice 400']));
    await expect(input).toHaveAttribute('aria-expanded', 'true');
  }
}`,...H.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.type(input, 'm400');
    const option = await within(canvasElement).findByRole('option', {
      name: /Matrice 400/
    });
    await expect(option).toHaveTextContent('aussi appelé « M400 »');
    await userEvent.keyboard('{Enter}');
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : m400');
    await expect(input).toHaveValue('Matrice 400');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
  }
}`,...q.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.click(input);
    await userEvent.keyboard('{Escape}');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await userEvent.keyboard('{ArrowDown}');
    await expect(input).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{ArrowDown}{ArrowDown}');
    const activeId = input.getAttribute('aria-activedescendant');
    await expect(activeId).toBeTruthy();
    await expect(canvasElement.ownerDocument.getElementById(activeId!)).toHaveTextContent('Matrice 4D');
    await userEvent.keyboard('{Enter}');
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : m4d');
  }
}`,...S.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.type(input, 'phantom');
    await userEvent.keyboard('{ArrowUp}');
    const active = canvasElement.ownerDocument.getElementById(input.getAttribute('aria-activedescendant')!);
    // ArrowUp wraps to the last enabled option, never to the disabled one.
    await expect(active).toHaveTextContent('Phantom 4 RTK');
  }
}`,...R.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'air3'
  },
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.clear(input);
    await userEvent.type(input, 'xyz');
    await expect(within(canvasElement).getByText('Aucun résultat')).toBeVisible();
    await userEvent.tab();
    // Leaving with text that matches nothing restores the current value.
    await expect(input).toHaveValue('Air 3');
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : air3');
  }
}`,...I.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'air3'
  },
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.clear(input);
    await userEvent.tab();
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : (vide)');
  }
}`,...P.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'air3',
    required: true
  },
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.clear(input);
    await userEvent.tab();
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : air3');
    await expect(input).toHaveValue('Air 3');
  }
}`,...F.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.type(input, 'mini');
    await userEvent.click(await within(canvasElement).findByRole('option', {
      name: /Mini 5 Pro/
    }));
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : mini5');
    await expect(input).toHaveFocus();
  }
}`,...W.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Modèle obligatoire',
    required: true
  }
}`,...O.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    modelValue: 'm4t'
  }
}`,...K.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  decorators: [() => ({
    template: '<div style="--wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-surface: #18223a; --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>'
  })],
  play: async ({
    canvasElement
  }) => {
    await userEvent.type(box(canvasElement), 'mat');
    await expect(within(canvasElement).getByRole('listbox')).toBeVisible();
  }
}`,...N.parameters?.docs?.source}}};const Le=["Default","Preselected","TypeToFilter","FindByAlias","KeyboardOnly","DisabledOptionSkipped","NoFreeText","ClearWhenEmptied","RequiredKeepsValue","MouseChoice","WithError","Disabled","Dark"];export{P as ClearWhenEmptied,N as Dark,B as Default,K as Disabled,R as DisabledOptionSkipped,q as FindByAlias,S as KeyboardOnly,W as MouseChoice,I as NoFreeText,D as Preselected,F as RequiredKeepsValue,H as TypeToFilter,O as WithError,Le as __namedExportsOrder,ze as default};
