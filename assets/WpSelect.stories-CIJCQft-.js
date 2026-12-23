import{d as S,v as w,w as q,o as l,f as C,n as x,e as m,t as g,g as V,F as k,k as B}from"./iframe-eUscR5kL.js";import{W as E}from"./WpField-Si_XWCDG.js";import{_ as R}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";const T=["id","aria-describedby","aria-invalid","aria-required","value","disabled"],W=["selected"],O=["value","disabled"],u=S({__name:"WpSelect",props:{modelValue:{},options:{},label:{},placeholder:{},hint:{},error:{},disabled:{type:Boolean,default:!1},required:{type:Boolean,default:!1},id:{}},emits:["update:modelValue"],setup(e,{emit:t}){const f=t;return(N,b)=>(l(),w(E,{label:e.label,required:e.required,hint:e.hint,error:e.error,"control-id":e.id},{default:q(({id:h,describedBy:v,invalid:y})=>[C("select",{id:h,"aria-describedby":v,"aria-invalid":y||void 0,"aria-required":e.required||void 0,class:x(["wp-select",{"wp-select--error":e.error}]),value:e.modelValue,disabled:e.disabled,onChange:b[0]||(b[0]=a=>f("update:modelValue",a.target.value))},[e.placeholder?(l(),m("option",{key:0,value:"",disabled:"",selected:!e.modelValue},g(e.placeholder),9,W)):V("",!0),(l(!0),m(k,null,B(e.options,a=>(l(),m("option",{key:a.value,value:a.value,disabled:a.disabled},g(a.label),9,O))),128))],42,T)]),_:1},8,["label","required","hint","error","control-id"]))}}),D=R(u,[["__scopeId","data-v-2d4ce603"]]);u.__docgenInfo=Object.assign({displayName:u.name??u.__name},{exportName:"default",displayName:"WpSelect",description:"",tags:{},props:[{name:"modelValue",required:!1,type:{name:"string"}},{name:"options",required:!0,type:{name:"Array",elements:[{name:"WpSelectOption"}]}},{name:"label",required:!1,type:{name:"string"}},{name:"placeholder",required:!1,type:{name:"string"}},{name:"hint",required:!1,type:{name:"string"}},{name:"error",required:!1,type:{name:"string"}},{name:"disabled",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"required",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"id",description:"Id of the select; generated when absent.",required:!1,type:{name:"string"}}],events:[{name:"update:modelValue",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpSelect/WpSelect.vue"]});const{expect:p,within:L}=__STORYBOOK_MODULE_TEST__,_={title:"Components/WpSelect",component:D,tags:["autodocs"]},r=[{value:"OUV",label:"Catégorie ouverte"},{value:"HSS",label:"HSS"},{value:"STSEM",label:"STS européen"}],o={args:{label:"Régime de vol",placeholder:"Choisir…",options:r}},s={args:{label:"Régime de vol",modelValue:"HSS",options:r}},i={args:{label:"Régime de vol",placeholder:"Choisir…",options:r,error:"Champ requis."}},n={args:{label:"Régime de vol",modelValue:"OUV",options:r,disabled:!0}},d={args:{label:"Régime de vol",placeholder:"Choisir…",options:r},parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'})]},c={args:{label:"Taille",options:r,error:"Champ requis."},play:async({canvasElement:e})=>{const t=L(e).getByLabelText("Taille");await p(t.tagName).toBe("SELECT"),await p(t.getAttribute("aria-invalid")).toBe("true"),await p(e.querySelector(`#${t.getAttribute("aria-describedby")}`)?.textContent).toContain("requis")}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Régime de vol',
    placeholder: 'Choisir…',
    options
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Régime de vol',
    modelValue: 'HSS',
    options
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Régime de vol',
    placeholder: 'Choisir…',
    options,
    error: 'Champ requis.'
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Régime de vol',
    modelValue: 'OUV',
    options,
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Régime de vol',
    placeholder: 'Choisir…',
    options
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  decorators: [() => ({
    template: '<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'
  })]
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Taille',
    options,
    error: 'Champ requis.'
  },
  play: async ({
    canvasElement
  }) => {
    const champ = within(canvasElement).getByLabelText('Taille');
    await expect(champ.tagName).toBe('SELECT');
    await expect(champ.getAttribute('aria-invalid')).toBe('true');
    await expect(canvasElement.querySelector(\`#\${champ.getAttribute('aria-describedby')}\`)?.textContent).toContain('requis');
  }
}`,...c.parameters?.docs?.source}}};const I=["Default","Selected","WithError","Disabled","Dark","LibelleRelie"];export{d as Dark,o as Default,n as Disabled,c as LibelleRelie,s as Selected,i as WithError,I as __namedExportsOrder,_ as default};
