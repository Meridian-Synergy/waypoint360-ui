import{d as ye,H as fe,e as m,q as xe,t as h,g as M,f as E,n as Q,B as ie,I as ge,J as he,F as le,k as Ee,D as ke,h as V,j as T,y as Ae,o as b}from"./iframe-8tZjB9yl.js";import{_ as Te}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";function Z(e){return e.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim()}function X(e,a){const t=Z(e),w=t.replace(/ /g,"");return a.every(y=>t.includes(y)||w.includes(y))}function Ve(e,a,t){const w=Z(e.label);if(X(e.label,t))return w.startsWith(a)?{score:0}:w.split(" ").some(c=>c.startsWith(t[0]))?{score:1}:{score:2};if(e.hint&&X(e.hint,t))return{score:3};const y=e.keywords?.find(c=>X(c,t));return y?{score:4,via:y}:null}function Be(e,a){const t=Z(a);if(!t)return e.map(i=>({option:i}));const w=t.split(" "),y=new Map;for(const i of e)y.has(i.group??"")||y.set(i.group??"",y.size);const c=i=>y.get(i.group??"");return e.map((i,d)=>({option:i,index:d,r:Ve(i,t,w)})).filter(i=>i.r!==null).sort((i,d)=>c(i.option)-c(d.option)||i.r.score-d.r.score||i.index-d.index).map(({option:i,r:d})=>d.via?{option:i,via:d.via}:{option:i})}const Ce={key:0,class:"wp-combobox__req"},Me={class:"wp-combobox__control"},_e=["aria-expanded","aria-activedescendant","aria-required","aria-invalid","aria-describedby","value","placeholder","disabled"],qe=["disabled"],De=["aria-label"],Se={key:0,class:"wp-combobox__group",role:"presentation"},He=["id","aria-selected","aria-disabled","onMousemove","onClick"],Re={class:"wp-combobox__option-label"},Ie={key:0,class:"wp-combobox__option-hint"},Pe={key:1,class:"wp-combobox__option-hint"},Ne={key:0,class:"wp-combobox__empty",role:"presentation"},Fe={key:1,class:"wp-combobox__more",role:"presentation"},$=ye({__name:"WpCombobox",props:{modelValue:{default:""},options:{},label:{default:""},placeholder:{default:""},hint:{default:""},error:{default:""},disabled:{type:Boolean,default:!1},required:{type:Boolean,default:!1},noResultsText:{default:"Aucun résultat"},viaText:{default:"aussi appelé"},maxResults:{default:100}},emits:["update:modelValue"],setup(e,{emit:a}){const t=e,w=a,c=`wp-combobox-${ke()}`,i=`${c}-list`,d=`${c}-note`,ee=V(null),_=V(null),f=V(!1),g=V(""),k=V(!1),s=V(-1),ue=T(()=>t.options.find(o=>o.value===t.modelValue)??null),ae=T(()=>ue.value?.label??"");fe(ae,o=>{k.value||(g.value=o)},{immediate:!0});const te=T(()=>Be(t.options,k.value?g.value:"")),p=T(()=>te.value.slice(0,t.maxResults)),ce=T(()=>te.value.length>p.value.length),j=o=>`${c}-opt-${o}`,de=T(()=>f.value&&s.value>=0?j(s.value):void 0);function G(o,v){const l=p.value.length;for(let A=0,C=o;A<l;A++,C=(C+v+l)%l)if(!p.value[C].option.disabled)return C;return-1}function J(){Ae(()=>{_.value?.querySelector(`#${CSS.escape(j(s.value))}`)?.scrollIntoView?.({block:"nearest"})})}function Y(){if(t.disabled||f.value)return;f.value=!0;const o=p.value.findIndex(v=>v.option.value===t.modelValue);s.value=o>=0?o:G(0,1),J()}function q(){f.value=!1,s.value=-1}function oe(o){o.disabled||(k.value=!1,g.value=o.label,q(),o.value!==t.modelValue&&w("update:modelValue",o.value))}function ne(){q(),k.value&&!g.value.trim()&&!t.required&&t.modelValue&&w("update:modelValue",""),k.value=!1,g.value=ae.value}function pe(o){g.value=o.target.value,k.value=!0,f.value=!0,s.value=G(0,1),J()}function re(o){if(!f.value){Y();return}if(!p.value.length)return;const v=s.value<0?o===1?0:p.value.length-1:s.value+o;s.value=G((v+p.value.length)%p.value.length,o),J()}function ve(o){switch(o.key){case"ArrowDown":o.preventDefault(),re(1);break;case"ArrowUp":o.preventDefault(),re(-1);break;case"Enter":f.value&&s.value>=0&&(o.preventDefault(),oe(p.value[s.value].option));break;case"Escape":f.value?(o.preventDefault(),q()):g.value&&(o.preventDefault(),g.value="",k.value=!0);break;case"Tab":ne();break}}function me(o){_.value&&o.relatedTarget instanceof Node&&_.value.contains(o.relatedTarget)||ne()}function be(){t.disabled||(f.value?q():(ee.value?.focus(),Y()))}const we=T(()=>t.error||t.hint?d:void 0);return(o,v)=>(b(),m("div",{class:Q(["wp-combobox",{"wp-combobox--disabled":e.disabled}])},[e.label?(b(),m("label",{key:0,for:c,class:"wp-combobox__label"},[xe(h(e.label),1),e.required?(b(),m("span",Ce," *")):M("",!0)])):M("",!0),E("div",Me,[E("input",{id:c,ref_key:"input",ref:ee,class:Q(["wp-combobox__input",{"wp-combobox__input--error":e.error}]),type:"text",role:"combobox",autocomplete:"off",autocapitalize:"off",spellcheck:"false","aria-autocomplete":"list","aria-expanded":f.value,"aria-controls":i,"aria-activedescendant":de.value,"aria-required":e.required||void 0,"aria-invalid":e.error?!0:void 0,"aria-describedby":we.value,value:g.value,placeholder:e.placeholder,disabled:e.disabled,onInput:pe,onKeydown:ve,onClick:Y,onBlur:me},null,42,_e),E("button",{type:"button",class:"wp-combobox__toggle",tabindex:"-1","aria-hidden":"true",disabled:e.disabled,onMousedown:v[0]||(v[0]=ie(()=>{},["prevent"])),onClick:be},[...v[2]||(v[2]=[E("svg",{width:"14",height:"14",viewBox:"0 0 20 20",fill:"none","aria-hidden":"true"},[E("path",{d:"M5 7.5 10 12.5 15 7.5",stroke:"currentColor","stroke-width":"1.75","stroke-linecap":"round","stroke-linejoin":"round"})],-1)])],40,qe),ge(E("ul",{id:i,ref_key:"list",ref:_,class:"wp-combobox__list",role:"listbox","aria-label":e.label||void 0,onMousedown:v[1]||(v[1]=ie(()=>{},["prevent"]))},[(b(!0),m(le,null,Ee(p.value,(l,A)=>(b(),m(le,{key:l.option.value},[l.option.group&&l.option.group!==p.value[A-1]?.option.group?(b(),m("li",Se,h(l.option.group),1)):M("",!0),E("li",{id:j(A),role:"option","aria-selected":l.option.value===e.modelValue,"aria-disabled":l.option.disabled||void 0,class:Q(["wp-combobox__option",{"wp-combobox__option--active":A===s.value,"wp-combobox__option--selected":l.option.value===e.modelValue,"wp-combobox__option--disabled":l.option.disabled}]),onMousemove:C=>s.value=A,onClick:C=>oe(l.option)},[E("span",Re,h(l.option.label),1),l.via?(b(),m("span",Ie,h(e.viaText)+" « "+h(l.via)+" »",1)):l.option.hint?(b(),m("span",Pe,h(l.option.hint),1)):M("",!0)],42,He)],64))),128)),p.value.length?ce.value?(b(),m("li",Fe,"…")):M("",!0):(b(),m("li",Ne,h(e.noResultsText),1))],40,De),[[he,f.value]])]),e.error?(b(),m("span",{key:1,id:d,class:"wp-combobox__error"},h(e.error),1)):e.hint?(b(),m("span",{key:2,id:d,class:"wp-combobox__hint"},h(e.hint),1)):M("",!0)],2))}}),se=Te($,[["__scopeId","data-v-963ee6a8"]]);$.__docgenInfo=Object.assign({displayName:$.name??$.__name},{exportName:"default",displayName:"WpCombobox",description:"",tags:{},props:[{name:"modelValue",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"options",required:!0,type:{name:"Array",elements:[{name:"WpComboboxOption"}]}},{name:"label",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"placeholder",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"hint",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"error",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"required",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"noResultsText",description:"Shown when nothing matches the typed text.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Aucun résultat'"}},{name:"viaText",description:'Prefix shown before the keyword that matched (e.g. "also known as").',required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'aussi appelé'"}},{name:"maxResults",description:"Most options rendered at once; the user narrows the list by typing.",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"100"}}],events:[{name:"update:modelValue",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpCombobox/WpCombobox.vue"]});const{expect:n,userEvent:r,waitFor:Oe,within:u}=__STORYBOOK_MODULE_TEST__,We=[{value:"agras",label:"Agras T40"},{value:"air3",label:"Air 3"},{value:"m4d",label:"Matrice 4D",keywords:["M4D"]},{value:"m4e",label:"Matrice 4E",keywords:["M4E","Matrice 4 Enterprise"]},{value:"m4t",label:"Matrice 4T"},{value:"m400",label:"Matrice 400",keywords:["M400","Matrice 400 RTK"]},{value:"mini4",label:"Mini 4 Pro",keywords:["Mini Pro 4"]},{value:"mini5",label:"Mini 5 Pro",keywords:["Mini Pro 5"]},{value:"p4",label:"Phantom 4",keywords:["P4"]},{value:"p4rtk",label:"Phantom 4 RTK",keywords:["P4 RTK"]},{value:"old",label:"Phantom 3 Advanced",disabled:!0}],$e={title:"Components/WpCombobox",component:se,tags:["autodocs"],args:{label:"Modèle",placeholder:"Tapez le début du nom…",options:We,required:!1,disabled:!1},parameters:{a11y:{test:"error"},docs:{description:{component:"Searchable single choice (WAI-ARIA APG Combobox, list autocomplete). Typing filters on every word, in any order, ignoring accents and case, and on `keywords` (aliases): the matching alias is shown under the option. Arrow keys, Enter, Escape. The value is always one of the options."}}},render:e=>({components:{WpCombobox:se},setup(){const a=V(e.modelValue??"");return{args:e,value:a}},template:'<div style="max-width: 360px; min-height: 380px"><WpCombobox v-bind="args" v-model="value" /><p data-testid="value" style="margin-top: 12px; font-size: 12px">valeur : {{ value || "(vide)" }}</p></div>'})},x=e=>u(e).getByRole("combobox"),B=e=>u(e).getByTestId("value"),D={},S={args:{modelValue:"m4e"}},H={play:async({canvasElement:e})=>{const a=x(e);await r.type(a,"mat 4");const t=u(e).getByRole("listbox");await Oe(()=>n(u(t).getAllByRole("option").map(w=>w.querySelector(".wp-combobox__option-label")?.textContent)).toEqual(["Matrice 4D","Matrice 4E","Matrice 4T","Matrice 400"])),await n(a).toHaveAttribute("aria-expanded","true")}},R={play:async({canvasElement:e})=>{const a=x(e);await r.type(a,"m400");const t=await u(e).findByRole("option",{name:/Matrice 400/});await n(t).toHaveTextContent("aussi appelé « M400 »"),await r.keyboard("{Enter}"),await n(B(e)).toHaveTextContent("valeur : m400"),await n(a).toHaveValue("Matrice 400"),await n(a).toHaveAttribute("aria-expanded","false")}},I={play:async({canvasElement:e})=>{const a=x(e);await r.click(a),await r.keyboard("{Escape}"),await n(a).toHaveAttribute("aria-expanded","false"),await r.keyboard("{ArrowDown}"),await n(a).toHaveAttribute("aria-expanded","true"),await r.keyboard("{ArrowDown}{ArrowDown}");const t=a.getAttribute("aria-activedescendant");await n(t).toBeTruthy(),await n(e.ownerDocument.getElementById(t)).toHaveTextContent("Matrice 4D"),await r.keyboard("{Enter}"),await n(B(e)).toHaveTextContent("valeur : m4d")}},P={play:async({canvasElement:e})=>{const a=x(e);await r.type(a,"phantom"),await r.keyboard("{ArrowUp}");const t=e.ownerDocument.getElementById(a.getAttribute("aria-activedescendant"));await n(t).toHaveTextContent("Phantom 4 RTK")}},N={args:{modelValue:"air3"},play:async({canvasElement:e})=>{const a=x(e);await r.clear(a),await r.type(a,"xyz"),await n(u(e).getByText("Aucun résultat")).toBeVisible(),await r.tab(),await n(a).toHaveValue("Air 3"),await n(B(e)).toHaveTextContent("valeur : air3")}},F={args:{modelValue:"air3"},play:async({canvasElement:e})=>{const a=x(e);await r.clear(a),await r.tab(),await n(B(e)).toHaveTextContent("valeur : (vide)")}},O={args:{modelValue:"air3",required:!0},play:async({canvasElement:e})=>{const a=x(e);await r.clear(a),await r.tab(),await n(B(e)).toHaveTextContent("valeur : air3"),await n(a).toHaveValue("Air 3")}},W={play:async({canvasElement:e})=>{const a=x(e);await r.type(a,"mini"),await r.click(await u(e).findByRole("option",{name:/Mini 5 Pro/})),await n(B(e)).toHaveTextContent("valeur : mini5"),await n(a).toHaveFocus()}},z={args:{error:"Modèle obligatoire",required:!0}},K={args:{disabled:!0,modelValue:"m4t"}},U={parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-surface: #18223a; --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>'})],play:async({canvasElement:e})=>{await r.type(x(e),"mat"),await n(u(e).getByRole("listbox")).toBeVisible()}},ze=[{value:"FR",label:"France",group:"Pays de l’EASA",keywords:["FR"]},{value:"DE",label:"Allemagne",group:"Pays de l’EASA",keywords:["DE","Deutschland"]},{value:"ES",label:"Espagne",group:"Pays de l’EASA",keywords:["ES","España"]},{value:"CA",label:"Canada",group:"Amérique du Nord",keywords:["CA"]},{value:"US",label:"États-Unis",group:"Amérique du Nord",keywords:["US","USA"]},{value:"MA",label:"Maroc",group:"Autres pays",keywords:["MA"]}],L={args:{label:"Pays",options:ze,placeholder:"Tapez le début du pays…"},play:async({canvasElement:e})=>{const a=x(e);await r.click(a),await n(u(e).getByText("Amérique du Nord")).toBeVisible(),await r.type(a,"deutsch");const t=u(e).getByRole("listbox");await n(u(t).getAllByRole("option")).toHaveLength(1),await n(u(t).getByText("Pays de l’EASA")).toBeVisible(),await n(u(t).queryByText("Amérique du Nord")).toBeNull(),await r.keyboard("{Enter}"),await n(B(e)).toHaveTextContent("valeur : DE")}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:"{}",...D.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 'm4e'
  }
}`,...S.parameters?.docs?.source}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const input = box(canvasElement);
    await userEvent.type(input, 'mat 4');
    const list = within(canvasElement).getByRole('listbox');
    await waitFor(() => expect(within(list).getAllByRole('option').map(o => o.querySelector('.wp-combobox__option-label')?.textContent)).toEqual(['Matrice 4D', 'Matrice 4E', 'Matrice 4T', 'Matrice 400']));
    await expect(input).toHaveAttribute('aria-expanded', 'true');
  }
}`,...H.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}};const je=["Default","Preselected","TypeToFilter","FindByAlias","KeyboardOnly","DisabledOptionSkipped","NoFreeText","ClearWhenEmptied","RequiredKeepsValue","MouseChoice","WithError","Disabled","Dark","Grouped"];export{F as ClearWhenEmptied,U as Dark,D as Default,K as Disabled,P as DisabledOptionSkipped,R as FindByAlias,L as Grouped,I as KeyboardOnly,W as MouseChoice,N as NoFreeText,S as Preselected,O as RequiredKeepsValue,H as TypeToFilter,z as WithError,je as __namedExportsOrder,$e as default};
