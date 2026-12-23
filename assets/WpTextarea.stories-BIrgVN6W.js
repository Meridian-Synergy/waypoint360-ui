import{d as A,v as k,w as D,o as c,f as S,n as x,e as y,s as w,t as m,F as B,g as v,j as q}from"./iframe-eUscR5kL.js";import{W as E}from"./WpField-Si_XWCDG.js";import{_ as W}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";const O=.8;function R(e,a){return a<=0?"ok":e>=a?"max":e/a>=O?"warn":"ok"}const I=["id","aria-describedby","aria-invalid","aria-required","placeholder","value","disabled","rows","maxlength"],u=A({__name:"WpTextarea",props:{modelValue:{},label:{},placeholder:{},hint:{},error:{},disabled:{type:Boolean,default:!1},required:{type:Boolean,default:!1},rows:{default:3},maxlength:{},limitLabel:{},id:{}},emits:["update:modelValue"],setup(e,{emit:a}){const b=e,L=a,g=q(()=>(b.modelValue??"").length),f=q(()=>R(g.value,b.maxlength??0));return($,h)=>(c(),k(E,{label:e.label,required:e.required,hint:e.hint,error:e.error,"control-id":e.id},{default:D(({id:T,describedBy:V,invalid:C})=>[S("textarea",{id:T,"aria-describedby":V,"aria-invalid":C||void 0,"aria-required":e.required||void 0,class:x(["wp-textarea",{"wp-textarea--error":e.error}]),placeholder:e.placeholder,value:e.modelValue,disabled:e.disabled,rows:e.rows,maxlength:e.maxlength,onInput:h[0]||(h[0]=N=>L("update:modelValue",N.target.value))},null,42,I),e.maxlength?(c(),y("span",{key:0,class:x(["wp-textarea__count",`wp-textarea__count--${f.value}`]),"aria-live":"polite"},[w(m(g.value)+"/"+m(e.maxlength),1),f.value==="max"&&e.limitLabel?(c(),y(B,{key:0},[w(" · "+m(e.limitLabel),1)],64)):v("",!0)],2)):v("",!0)]),_:1},8,["label","required","hint","error","control-id"]))}}),F=W(u,[["__scopeId","data-v-28527e44"]]);u.__docgenInfo=Object.assign({displayName:u.name??u.__name},{exportName:"default",displayName:"WpTextarea",description:"",tags:{},props:[{name:"modelValue",required:!1,type:{name:"string"}},{name:"label",required:!1,type:{name:"string"}},{name:"placeholder",required:!1,type:{name:"string"}},{name:"hint",required:!1,type:{name:"string"}},{name:"error",required:!1,type:{name:"string"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"required",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"rows",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"3"}},{name:"maxlength",description:"Pose la limite de saisie ET affiche le compteur.",required:!1,type:{name:"number"}},{name:"limitLabel",description:`Texte du palier haut, dans la langue du consommateur — « limite atteinte ».

⚠️ Sans lui, il ne reste que la couleur : elle échoue au critère WCAG 1.4.1
et n'existe pas pour un lecteur d'écran. Le composant ne peut pas traduire
à la place de l'application, mais il peut refuser de faire semblant.`,required:!1,type:{name:"string"}},{name:"id",description:"Id of the textarea; generated when absent.",required:!1,type:{name:"string"}}],events:[{name:"update:modelValue",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpTextarea/WpTextarea.vue"]});const{expect:p,within:P}=__STORYBOOK_MODULE_TEST__,H={title:"Components/WpTextarea",component:F,tags:["autodocs"]},r={args:{label:"Autres informations utiles",placeholder:"Nombre de vols, durée moyenne…"}},t={args:{label:"Notes",modelValue:"...",error:"Champ requis."}},l={args:{label:"Notes",modelValue:"Lecture seule",disabled:!0}},n={args:{label:"Description",maxlength:500,modelValue:"Trois lignes de présentation."}},o={args:{label:"Description",maxlength:100,modelValue:"x".repeat(85)}},s={args:{label:"Description",maxlength:100,modelValue:"x".repeat(100),limitLabel:"limite atteinte"}},i={args:{label:"Autres informations utiles",placeholder:"Nombre de vols, durée moyenne…"},parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'})]},d={args:{label:"Note",hint:"Où l'accord a été donné."},play:async({canvasElement:e})=>{const a=P(e).getByLabelText("Note");await p(a.tagName).toBe("TEXTAREA"),await p(a.getAttribute("aria-describedby")).toBeTruthy(),await p(e.querySelector(`#${a.getAttribute("aria-describedby")}`)?.textContent).toContain("accord")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Autres informations utiles',
    placeholder: 'Nombre de vols, durée moyenne…'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Notes',
    modelValue: '...',
    error: 'Champ requis.'
  }
}`,...t.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Notes',
    modelValue: 'Lecture seule',
    disabled: true
  }
}`,...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Description',
    maxlength: 500,
    modelValue: 'Trois lignes de présentation.'
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Description',
    maxlength: 100,
    modelValue: 'x'.repeat(85)
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  // ⚠️ Le texte accompagne la couleur : elle seule ne dit rien à un lecteur
  // d'écran, ni à qui ne distingue pas le rouge de l'orange.
  args: {
    label: 'Description',
    maxlength: 100,
    modelValue: 'x'.repeat(100),
    limitLabel: 'limite atteinte'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Autres informations utiles',
    placeholder: 'Nombre de vols, durée moyenne…'
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  decorators: [() => ({
    template: '<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'
  })]
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Note',
    hint: 'Où l\\'accord a été donné.'
  },
  play: async ({
    canvasElement
  }) => {
    const champ = within(canvasElement).getByLabelText('Note');
    await expect(champ.tagName).toBe('TEXTAREA');
    await expect(champ.getAttribute('aria-describedby')).toBeTruthy();
    await expect(canvasElement.querySelector(\`#\${champ.getAttribute('aria-describedby')}\`)?.textContent).toContain('accord');
  }
}`,...d.parameters?.docs?.source}}};const K=["Default","WithError","Disabled","AvecCompteur","CompteurProcheDeLaLimite","CompteurALaLimite","Dark","LibelleRelie"];export{n as AvecCompteur,s as CompteurALaLimite,o as CompteurProcheDeLaLimite,i as Dark,r as Default,l as Disabled,d as LibelleRelie,t as WithError,K as __namedExportsOrder,H as default};
