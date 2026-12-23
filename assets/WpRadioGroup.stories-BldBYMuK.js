import{d as y,v,w as h,q as w,o as d,f as u,e as p,F as V,k as q,n as k,I as _,t as E}from"./iframe-eUscR5kL.js";import{W as x}from"./WpField-Si_XWCDG.js";import{_ as R}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";const W=["aria-labelledby","aria-describedby","aria-invalid","aria-required"],B=["name","value","checked","disabled","onChange"],s=y({__name:"WpRadioGroup",props:{modelValue:{},options:{},label:{},hint:{},error:{},required:{type:Boolean,default:!1}},emits:["update:modelValue"],setup(e,{emit:n}){const c=n,m=w();return(S,D)=>(d(),v(x,{group:"",label:e.label,required:e.required,hint:e.hint,error:e.error},{default:h(({labelId:f,describedBy:g,invalid:b})=>[u("div",{class:"wp-radio-group",role:"radiogroup","aria-labelledby":f,"aria-describedby":g,"aria-invalid":b||void 0,"aria-required":e.required||void 0},[(d(!0),p(V,null,q(e.options,a=>(d(),p("label",{key:a.value,class:k(["wp-radio",{"wp-radio--disabled":a.disabled}])},[u("input",{type:"radio",name:_(m),value:a.value,checked:e.modelValue===a.value,disabled:a.disabled,onChange:G=>c("update:modelValue",a.value)},null,40,B),u("span",null,E(a.label),1)],2))),128))],8,W)]),_:1},8,["label","required","hint","error"]))}}),P=R(s,[["__scopeId","data-v-2bb7ac04"]]);s.__docgenInfo=Object.assign({displayName:s.name??s.__name},{exportName:"default",displayName:"WpRadioGroup",description:"",tags:{},props:[{name:"modelValue",required:!1,type:{name:"string"}},{name:"options",required:!0,type:{name:"Array",elements:[{name:"WpRadioOption"}]}},{name:"label",required:!1,type:{name:"string"}},{name:"hint",required:!1,type:{name:"string"}},{name:"error",required:!1,type:{name:"string"}},{name:"required",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}}],events:[{name:"update:modelValue",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpRadioGroup/WpRadioGroup.vue"]});const{expect:C,within:O}=__STORYBOOK_MODULE_TEST__,N={title:"Components/WpRadioGroup",component:P,tags:["autodocs"]},i=[{value:"EV",label:"En vue du télépilote"},{value:"HV",label:"Hors vue du télépilote",disabled:!0}],r={args:{label:"Pilotage de l'aéronef",modelValue:"EV",options:i}},o={args:{label:"Pilotage de l'aéronef",options:i,error:"Champ requis."}},l={args:{label:"Pilotage de l'aéronef",modelValue:"EV",options:i},parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-scheme: dark; --wp-color-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'})]},t={args:{label:"Pilotage de l'aéronef",options:i},play:async({canvasElement:e})=>{const n=O(e).getByRole("radiogroup",{name:"Pilotage de l'aéronef"});await C(n).toBeTruthy()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pilotage de l'aéronef",
    modelValue: 'EV',
    options
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pilotage de l'aéronef",
    options,
    error: 'Champ requis.'
  }
}`,...o.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pilotage de l'aéronef",
    modelValue: 'EV',
    options
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  decorators: [() => ({
    template: '<div style="--wp-scheme: dark; --wp-color-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'
  })]
}`,...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Pilotage de l'aéronef",
    options
  },
  play: async ({
    canvasElement
  }) => {
    const groupe = within(canvasElement).getByRole('radiogroup', {
      name: "Pilotage de l'aéronef"
    });
    await expect(groupe).toBeTruthy();
  }
}`,...t.parameters?.docs?.source}}};const H=["Default","WithError","Dark","LibelleRelie"];export{l as Dark,r as Default,t as LibelleRelie,o as WithError,H as __namedExportsOrder,N as default};
