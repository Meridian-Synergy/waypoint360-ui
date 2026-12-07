import{d as ge,H as he,e as v,q as Ee,t as h,g as M,f as k,n as ee,B as le,I as ke,J as Te,F as ue,k as Ve,D as Ae,h as A,j as V,y as Be,o as b}from"./iframe-DBDyql2n.js";import{_ as Ce}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";function te(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}function ae(e,a){const t=te(e),y=t.replace(/ /g,"");return a.every(f=>t.includes(f)||y.includes(f))}function Me(e,a,t){const y=te(e.label);if(ae(e.label,t))return y.startsWith(a)?{score:0}:y.split(" ").some(c=>c.startsWith(t[0]))?{score:1}:{score:2};if(e.hint&&ae(e.hint,t))return{score:3};const f=e.keywords?.find(c=>ae(c,t));return f?{score:4,via:f}:null}function _e(e,a){const t=te(a);if(!t)return e.map(i=>({option:i}));const y=t.split(" "),f=new Map;for(const i of e)f.has(i.group??"")||f.set(i.group??"",f.size);const c=i=>f.get(i.group??"");return e.map((i,d)=>({option:i,index:d,r:Me(i,t,y)})).filter(i=>i.r!==null).sort((i,d)=>c(i.option)-c(d.option)||i.r.score-d.r.score||i.index-d.index).map(({option:i,r:d})=>d.via?{option:i,via:d.via}:{option:i})}const He={key:0,class:"wp-combobox__req"},Se={class:"wp-combobox__control"},qe=["aria-expanded","aria-activedescendant","aria-required","aria-invalid","aria-describedby","value","placeholder","disabled"],De=["disabled"],Re=["aria-label"],Ie={key:0,class:"wp-combobox__group",role:"presentation"},Pe=["id","aria-selected","aria-disabled","onMousemove","onClick"],Ne={class:"wp-combobox__option-label"},Fe={key:0,class:"wp-combobox__option-hint"},Oe={key:1,class:"wp-combobox__option-hint"},We={key:0,class:"wp-combobox__empty",role:"presentation"},ze={key:1,class:"wp-combobox__more",role:"presentation"},G=ge({__name:"WpCombobox",props:{modelValue:{default:""},options:{},label:{default:""},placeholder:{default:""},hint:{default:""},error:{default:""},disabled:{type:Boolean,default:!1},required:{type:Boolean,default:!1},noResultsText:{default:"Aucun résultat"},viaText:{default:"aussi appelé"},maxResults:{default:100}},emits:["update:modelValue"],setup(e,{emit:a}){const t=e,y=a,c=`wp-combobox-${Ae()}`,i=`${c}-list`,d=`${c}-note`,J=A(null),_=A(null),x=A(!1),g=A(""),E=A(!1),u=A(-1),de=V(()=>t.options.find(n=>n.value===t.modelValue)??null),ne=V(()=>de.value?.label??"");he(ne,n=>{E.value||(g.value=n)},{immediate:!0});const oe=V(()=>_e(t.options,E.value?g.value:"")),p=V(()=>oe.value.slice(0,t.maxResults)),pe=V(()=>oe.value.length>p.value.length),Y=n=>`${c}-opt-${n}`,me=V(()=>x.value&&u.value>=0?Y(u.value):void 0);function Q(n,m){const s=p.value.length;for(let T=0,C=n;T<s;T++,C=(C+m+s)%s)if(!p.value[C].option.disabled)return C;return-1}function X(){Be(()=>{_.value?.querySelector(`#${CSS.escape(Y(u.value))}`)?.scrollIntoView?.({block:"nearest"})})}function Z(){if(t.disabled||x.value)return;x.value=!0;const n=p.value.findIndex(m=>m.option.value===t.modelValue);u.value=n>=0?n:Q(0,1),X()}function H(){x.value=!1,u.value=-1}function re(n){n.disabled||(E.value=!1,g.value=n.label,H(),n.value!==t.modelValue&&y("update:modelValue",n.value))}function ie(){H(),E.value&&!g.value.trim()&&!t.required&&t.modelValue&&y("update:modelValue",""),E.value=!1,g.value=ne.value}function ve(n){g.value=n.target.value,E.value=!0,x.value=!0,u.value=Q(0,1),X()}function se(n){if(!x.value){Z();return}if(!p.value.length)return;const m=u.value<0?n===1?0:p.value.length-1:u.value+n;u.value=Q((m+p.value.length)%p.value.length,n),X()}function be(n){switch(n.key){case"ArrowDown":n.preventDefault(),se(1);break;case"ArrowUp":n.preventDefault(),se(-1);break;case"Enter":x.value&&u.value>=0&&(n.preventDefault(),re(p.value[u.value].option));break;case"Escape":x.value?(n.preventDefault(),H()):g.value&&(n.preventDefault(),g.value="",E.value=!0);break;case"Tab":ie();break}}function we(n){_.value&&n.relatedTarget instanceof Node&&_.value.contains(n.relatedTarget)||ie()}function ye(){E.value||J.value?.select()}function fe(){t.disabled||(x.value?H():(J.value?.focus(),Z()))}const xe=V(()=>t.error||t.hint?d:void 0);return(n,m)=>(b(),v("div",{class:ee(["wp-combobox",{"wp-combobox--disabled":e.disabled}])},[e.label?(b(),v("label",{key:0,for:c,class:"wp-combobox__label"},[Ee(h(e.label),1),e.required?(b(),v("span",He," *")):M("",!0)])):M("",!0),k("div",Se,[k("input",{id:c,ref_key:"input",ref:J,class:ee(["wp-combobox__input",{"wp-combobox__input--error":e.error}]),type:"text",role:"combobox",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-autocomplete":"list","aria-expanded":x.value,"aria-controls":i,"aria-activedescendant":me.value,"aria-required":e.required||void 0,"aria-invalid":e.error?!0:void 0,"aria-describedby":xe.value,value:g.value,placeholder:e.placeholder,disabled:e.disabled,onInput:ve,onKeydown:be,onFocus:ye,onClick:Z,onBlur:we},null,42,qe),k("button",{type:"button",class:"wp-combobox__toggle",tabindex:"-1","aria-hidden":"true",disabled:e.disabled,onMousedown:m[0]||(m[0]=le(()=>{},["prevent"])),onClick:fe},[...m[2]||(m[2]=[k("svg",{width:"14",height:"14",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[k("path",{d:"M5 7.5 10 12.5 15 7.5",stroke:"currentColor","stroke-width":"1.75","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])],40,De),ke(k("ul",{id:i,ref_key:"list",ref:_,class:"wp-combobox__list",role:"listbox","aria-label":e.label||void 0,onMousedown:m[1]||(m[1]=le(()=>{},["prevent"]))},[(b(!0),v(ue,null,Ve(p.value,(s,T)=>(b(),v(ue,{key:s.option.value},[s.option.group&&s.option.group!==p.value[T-1]?.option.group?(b(),v("li",Ie,h(s.option.group),1)):M("",!0),k("li",{id:Y(T),role:"option","aria-selected":s.option.value===e.modelValue,"aria-disabled":s.option.disabled||void 0,class:ee(["wp-combobox__option",{"wp-combobox__option--active":T===u.value,"wp-combobox__option--selected":s.option.value===e.modelValue,"wp-combobox__option--disabled":s.option.disabled}]),onMousemove:C=>u.value=T,onClick:C=>re(s.option)},[k("span",Ne,h(s.option.label),1),s.via?(b(),v("span",Fe,h(e.viaText)+" « "+h(s.via)+" »",1)):s.option.hint?(b(),v("span",Oe,h(s.option.hint),1)):M("",!0)],42,Pe)],64))),128)),p.value.length?pe.value?(b(),v("li",ze,"…")):M("",!0):(b(),v("li",We,h(e.noResultsText),1))],40,Re),[[Te,x.value]])]),e.error?(b(),v("span",{key:1,id:d,class:"wp-combobox__error"},h(e.error),1)):e.hint?(b(),v("span",{key:2,id:d,class:"wp-combobox__hint"},h(e.hint),1)):M("",!0)],2))}}),ce=Ce(G,[["__scopeId","data-v-60e624e0"]]);G.__docgenInfo=Object.assign({displayName:G.name??G.__name},{exportName:"default",displayName:"WpCombobox",description:"",tags:{},props:[{name:"modelValue",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"options",required:!0,type:{name:"Array",elements:[{name:"WpComboboxOption"}]}},{name:"label",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"placeholder",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"hint",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"error",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"required",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"noResultsText",description:"Shown when nothing matches the typed text.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Aucun résultat'"}},{name:"viaText",description:'Prefix shown before the keyword that matched (e.g. "also known as").',required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'aussi appelé'"}},{name:"maxResults",description:"Most options rendered at once; the user narrows the list by typing.",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"100"}}],events:[{name:"update:modelValue",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpCombobox/WpCombobox.vue"]});const{expect:o,userEvent:r,waitFor:Ke,within:l}=__STORYBOOK_MODULE_TEST__,Ue=[{value:"agras",label:"Agras T40"},{value:"air3",label:"Air 3"},{value:"m4d",label:"Matrice 4D",keywords:["M4D"]},{value:"m4e",label:"Matrice 4E",keywords:["M4E","Matrice 4 Enterprise"]},{value:"m4t",label:"Matrice 4T"},{value:"m400",label:"Matrice 400",keywords:["M400","Matrice 400 RTK"]},{value:"mini4",label:"Mini 4 Pro",keywords:["Mini Pro 4"]},{value:"mini5",label:"Mini 5 Pro",keywords:["Mini Pro 5"]},{value:"p4",label:"Phantom 4",keywords:["P4"]},{value:"p4rtk",label:"Phantom 4 RTK",keywords:["P4 RTK"]},{value:"old",label:"Phantom 3 Advanced",disabled:!0}],Je={title:"Components/WpCombobox",component:ce,tags:["autodocs"],args:{label:"Modèle",placeholder:"Tapez le début du nom…",options:Ue,required:!1,disabled:!1},parameters:{a11y:{test:"error"},docs:{description:{component:"Searchable single choice (WAI-ARIA APG Combobox, list autocomplete). Typing filters on every word, in any order, ignoring accents and case, and on `keywords` (aliases): the matching alias is shown under the option. Arrow keys, Enter, Escape. The value is always one of the options."}}},render:e=>({components:{WpCombobox:ce},setup(){const a=A(e.modelValue??"");return{args:e,value:a}},template:'<div style="max-width: 360px; min-height: 380px"><WpCombobox v-bind="args" v-model="value" /><p data-testid="value" style="margin-top: 12px; font-size: 12px">valeur : {{ value || "(vide)" }}</p></div>'})},w=e=>l(e).getByRole("combobox"),B=e=>l(e).getByTestId("value"),S={},q={args:{modelValue:"m4e"}},D={play:async({canvasElement:e})=>{const a=w(e);await r.type(a,"mat 4");const t=l(e).getByRole("listbox");await Ke(()=>o(l(t).getAllByRole("option").map(y=>y.querySelector(".wp-combobox__option-label")?.textContent)).toEqual(["Matrice 4D","Matrice 4E","Matrice 4T","Matrice 400"])),await o(a).toHaveAttribute("aria-expanded","true")}},R={play:async({canvasElement:e})=>{const a=w(e);await r.type(a,"m400");const t=await l(e).findByRole("option",{name:/Matrice 400/});await o(t).toHaveTextContent("aussi appelé « M400 »"),await r.keyboard("{Enter}"),await o(B(e)).toHaveTextContent("valeur : m400"),await o(a).toHaveValue("Matrice 400"),await o(a).toHaveAttribute("aria-expanded","false")}},I={play:async({canvasElement:e})=>{const a=w(e);await r.click(a),await r.keyboard("{Escape}"),await o(a).toHaveAttribute("aria-expanded","false"),await r.keyboard("{ArrowDown}"),await o(a).toHaveAttribute("aria-expanded","true"),await r.keyboard("{ArrowDown}{ArrowDown}");const t=a.getAttribute("aria-activedescendant");await o(t).toBeTruthy(),await o(e.ownerDocument.getElementById(t)).toHaveTextContent("Matrice 4D"),await r.keyboard("{Enter}"),await o(B(e)).toHaveTextContent("valeur : m4d")}},P={play:async({canvasElement:e})=>{const a=w(e);await r.type(a,"phantom"),await r.keyboard("{ArrowUp}");const t=e.ownerDocument.getElementById(a.getAttribute("aria-activedescendant"));await o(t).toHaveTextContent("Phantom 4 RTK")}},N={args:{modelValue:"air3"},play:async({canvasElement:e})=>{const a=w(e);await r.clear(a),await r.type(a,"xyz"),await o(l(e).getByText("Aucun résultat")).toBeVisible(),await r.tab(),await o(a).toHaveValue("Air 3"),await o(B(e)).toHaveTextContent("valeur : air3")}},F={args:{modelValue:"air3"},play:async({canvasElement:e})=>{const a=w(e);await r.clear(a),await r.tab(),await o(B(e)).toHaveTextContent("valeur : (vide)")}},O={args:{modelValue:"air3",required:!0},play:async({canvasElement:e})=>{const a=w(e);await r.clear(a),await r.tab(),await o(B(e)).toHaveTextContent("valeur : air3"),await o(a).toHaveValue("Air 3")}},W={play:async({canvasElement:e})=>{const a=w(e);await r.type(a,"mini"),await r.click(await l(e).findByRole("option",{name:/Mini 5 Pro/})),await o(B(e)).toHaveTextContent("valeur : mini5"),await o(a).toHaveFocus()}},z={args:{error:"Modèle obligatoire",required:!0}},K={args:{disabled:!0,modelValue:"m4t"}},U={parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-surface: #18223a; --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>'})],play:async({canvasElement:e})=>{await r.type(w(e),"mat"),await o(l(e).getByRole("listbox")).toBeVisible()}},Le=[{value:"FR",label:"France",group:"Pays de l’EASA",keywords:["FR"]},{value:"DE",label:"Allemagne",group:"Pays de l’EASA",keywords:["DE","Deutschland"]},{value:"ES",label:"Espagne",group:"Pays de l’EASA",keywords:["ES","España"]},{value:"CA",label:"Canada",group:"Amérique du Nord",keywords:["CA"]},{value:"US",label:"États-Unis",group:"Amérique du Nord",keywords:["US","USA"]},{value:"MA",label:"Maroc",group:"Autres pays",keywords:["MA"]}],L={args:{label:"Pays",options:Le,placeholder:"Tapez le début du pays…"},play:async({canvasElement:e})=>{const a=w(e);await r.click(a),await o(l(e).getByText("Amérique du Nord")).toBeVisible(),await r.type(a,"deutsch");const t=l(e).getByRole("listbox");await o(l(t).getAllByRole("option")).toHaveLength(1),await o(l(t).getByText("Pays de l’EASA")).toBeVisible(),await o(l(t).queryByText("Amérique du Nord")).toBeNull(),await r.keyboard("{Enter}"),await o(B(e)).toHaveTextContent("valeur : DE")}},$={args:{modelValue:"m4t"},play:async({canvasElement:e})=>{const a=w(e);await r.click(a),await r.keyboard("mini"),await o(a).toHaveValue("mini"),await o(l(e).getByRole("option",{name:/Mini 4 Pro/})).toBeVisible()}},j={args:{modelValue:"m4t"},play:async({canvasElement:e})=>{const a=w(e);a.focus(),await r.keyboard("air"),await o(a).toHaveValue("air")}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:"{}",...S.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'm4e'
  }
}`,...q.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.type(input, 'mat 4');
    const list = within(canvasElement).getByRole('listbox');
    await waitFor(() => expect(within(list).getAllByRole('option').map(o => o.querySelector('.wp-combobox__option-label')?.textContent)).toEqual(['Matrice 4D', 'Matrice 4E', 'Matrice 4T', 'Matrice 400']));
    await expect(input).toHaveAttribute('aria-expanded', 'true');
  }
}`,...D.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    error: 'Modèle obligatoire',
    required: true
  }
}`,...z.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    modelValue: 'm4t'
  }
}`,...K.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Pays',
    options: COUNTRIES,
    placeholder: 'Tapez le début du pays…'
  },
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.click(input);
    await expect(within(canvasElement).getByText('Amérique du Nord')).toBeVisible();
    await userEvent.type(input, 'deutsch');
    const list = within(canvasElement).getByRole('listbox');
    await expect(within(list).getAllByRole('option')).toHaveLength(1);
    await expect(within(list).getByText('Pays de l’EASA')).toBeVisible();
    await expect(within(list).queryByText('Amérique du Nord')).toBeNull();
    await userEvent.keyboard('{Enter}');
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : DE');
  }
}`,...L.parameters?.docs?.source}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'm4t'
  },
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.click(input);
    await userEvent.keyboard('mini');
    // The current label is selected on focus: typing replaces it, it is not appended.
    await expect(input).toHaveValue('mini');
    await expect(within(canvasElement).getByRole('option', {
      name: /Mini 4 Pro/
    })).toBeVisible();
  }
}`,...$.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'm4t'
  },
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    input.focus();
    await userEvent.keyboard('air');
    await expect(input).toHaveValue('air');
  }
}`,...j.parameters?.docs?.source}}};const Ye=["Default","Preselected","TypeToFilter","FindByAlias","KeyboardOnly","DisabledOptionSkipped","NoFreeText","ClearWhenEmptied","RequiredKeepsValue","MouseChoice","WithError","Disabled","Dark","Grouped","TypingReplacesTheValue","TabIntoReplaces"];export{F as ClearWhenEmptied,U as Dark,S as Default,K as Disabled,P as DisabledOptionSkipped,R as FindByAlias,L as Grouped,I as KeyboardOnly,W as MouseChoice,N as NoFreeText,q as Preselected,O as RequiredKeepsValue,j as TabIntoReplaces,D as TypeToFilter,$ as TypingReplacesTheValue,z as WithError,Ye as __namedExportsOrder,Je as default};
