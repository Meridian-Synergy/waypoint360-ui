import{W as p}from"./WpInput-aihews_v.js";import"./iframe-eUscR5kL.js";import"./preload-helper-PPVm8Dsz.js";import"./_plugin-vue_export-helper-DlAUqK2U.js";const{expect:i,within:m}=__STORYBOOK_MODULE_TEST__,h={title:"Components/WpInput",component:p,tags:["autodocs"],argTypes:{type:{control:"select",options:["text","email","password","number"]}}},e={args:{label:"Nom de la mission",placeholder:"Ex: Inspection A47"}},a={args:{label:"Zone de vol",placeholder:"48.8566° N, 2.3522° E",hint:"Format: latitude° N/S, longitude° E/W"}},r={args:{label:"Référence client",modelValue:"REF-INVALID",error:"Format invalide — utilisez REF-AAAA-XXXXX."}},t={args:{label:"Altitude maximale",modelValue:"120 m (limité par SORA)",disabled:!0}},o={args:{label:"Mot de passe",type:"password",modelValue:"S3cr3t!",placeholder:"••••••••"}},s={args:{label:"Nom de la mission",placeholder:"Ex: Inspection A47"},parameters:{backgrounds:{default:"dark"}}},n={args:{label:"Mot de passe",type:"password",modelValue:"S3cr3t!"},parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'})]},l={args:{label:"Zone de vol",hint:"Latitude et longitude"},play:async({canvasElement:c})=>{const d=m(c).getByLabelText("Zone de vol");await i(d.tagName).toBe("INPUT"),await i(c.querySelector(`#${d.getAttribute("aria-describedby")}`)?.textContent).toContain("Latitude")}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Nom de la mission',
    placeholder: 'Ex: Inspection A47'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Zone de vol',
    placeholder: '48.8566° N, 2.3522° E',
    hint: 'Format: latitude° N/S, longitude° E/W'
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Référence client',
    modelValue: 'REF-INVALID',
    error: 'Format invalide — utilisez REF-AAAA-XXXXX.'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Altitude maximale',
    modelValue: '120 m (limité par SORA)',
    disabled: true
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mot de passe',
    type: 'password',
    modelValue: 'S3cr3t!',
    placeholder: '••••••••'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Nom de la mission',
    placeholder: 'Ex: Inspection A47'
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Mot de passe',
    type: 'password',
    modelValue: 'S3cr3t!'
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  decorators: [() => ({
    template: '<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>'
  })]
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Zone de vol',
    hint: 'Latitude et longitude'
  },
  play: async ({
    canvasElement
  }) => {
    const champ = within(canvasElement).getByLabelText('Zone de vol');
    await expect(champ.tagName).toBe('INPUT');
    await expect(canvasElement.querySelector(\`#\${champ.getAttribute('aria-describedby')}\`)?.textContent).toContain('Latitude');
  }
}`,...l.parameters?.docs?.source}}};const f=["Default","WithHint","WithError","Disabled","Password","Dark","PasswordOnDark","LibelleRelie"];export{s as Dark,e as Default,t as Disabled,l as LibelleRelie,o as Password,n as PasswordOnDark,r as WithError,a as WithHint,f as __namedExportsOrder,h as default};
