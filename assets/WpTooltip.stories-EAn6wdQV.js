import{d as fe,h as y,l as ae,K as Se,m as ne,e as oe,r as z,s as He,i as Re,w as Pe,L as Le,T as $e,g as ve,D as ge,o as Y,I as Me,f as _,v as we,n as he,q as Ne,t as ye,J as Ge,j as Ie,y as je,E as be}from"./iframe-ChXwhHp6.js";import{_ as Be}from"./_plugin-vue_export-helper-DlAUqK2U.js";import{W as ie}from"./WpBadge-D_eOPLjQ.js";import{W as J}from"./WpButton-lr8rqioJ.js";import"./preload-helper-PPVm8Dsz.js";const Ue={top:"bottom",bottom:"top",left:"right",right:"left"};function te(o,t,e){return e<t?t:Math.min(Math.max(o,t),e)}function I(o,t,e,a){switch(o){case"top":return t.top-a;case"bottom":return e.height-(t.top+t.height)-a;case"left":return t.left-a;case"right":return e.width-(t.left+t.width)-a}}function me(o,t,e){return(o==="top"||o==="bottom"?t.height:t.width)+e}function Ke(o,t,e,a="top",l=8,c=8,v=12){const p=o,r=t,d=Ue[a];let g=a;I(a,p,e,c)<me(a,r,l)&&(I(d,p,e,c)>=me(d,r,l)||I(d,p,e,c)>I(a,p,e,c))&&(g=d);const B=p.left+p.width/2,w=p.top+p.height/2;let u,b;switch(g){case"top":u=p.top-l-r.height,b=B-r.width/2;break;case"bottom":u=p.top+p.height+l,b=B-r.width/2;break;case"left":u=w-r.height/2,b=p.left-l-r.width;break;case"right":u=w-r.height/2,b=p.left+p.width+l;break}u=te(u,c,e.height-c-r.height),b=te(b,c,e.width-c-r.width);const W=g==="top"||g==="bottom",k=W?B-b:w-u,D=W?r.width:r.height,X=te(k,v,D-v);return{top:u,left:b,placement:g,arrowOffset:X}}function ze(o){return!o||o.hasAttribute("disabled")?!1:o.tabIndex>=0}const Ye=["tabindex"],Je=8,U=fe({__name:"WpTooltip",props:{text:{default:""},placement:{default:"top"},disabled:{type:Boolean,default:!1},openDelay:{default:300},closeDelay:{default:100}},setup(o){const t=o,e=`wp-tooltip-${ge()}`,a=y(null),l=y(null),c=y(!1),v=y("body"),p=y(!1);let r=null;const d=y(!1),g=y(t.placement),B=y({top:0,left:0,arrow:0});let w,u,b=0,W=!1,k=!1,D=!1;const X=Ie(()=>({top:`${B.value.top}px`,left:`${B.value.left}px`,"--wp-tooltip-arrow":`${B.value.arrow}px`}));function re(){clearTimeout(w),clearTimeout(u),w=void 0,u=void 0}function We(){const n=a.value?.firstElementChild;return n instanceof HTMLElement?n:null}function se(){if(!a.value)return;const n=We(),s=ze(n)?n:a.value;if(p.value=s===a.value,r&&r!==s&&Q(r),r=s,t.disabled){Q(s);return}const E=(s.getAttribute("aria-describedby")??"").split(/\s+/).filter(Boolean);E.includes(e)||s.setAttribute("aria-describedby",[...E,e].join(" "))}function Q(n){const s=(n.getAttribute("aria-describedby")??"").split(/\s+/).filter(E=>E&&E!==e);s.length?n.setAttribute("aria-describedby",s.join(" ")):n.removeAttribute("aria-describedby")}function Z(){t.disabled||(re(),!d.value&&(d.value=!0,qe(),je(ce)))}function T(){re(),d.value&&(d.value=!1,Ce())}function Te(){clearTimeout(u),u=void 0,!(d.value||w)&&(w=setTimeout(Z,t.openDelay))}function le(){clearTimeout(w),w=void 0,!u&&(u=setTimeout(()=>{u=void 0,!W&&!k&&!D&&T()},t.closeDelay))}function ce(){const n=r??a.value;if(!d.value||!n||!l.value)return;const s=n.getBoundingClientRect(),E=document.documentElement.clientWidth||window.innerWidth,de=document.documentElement.clientHeight||window.innerHeight;if(s.bottom<0||s.top>de||s.right<0||s.left>E){T();return}const G=Ke({top:s.top,left:s.left,width:s.width,height:s.height},{width:l.value.offsetWidth,height:l.value.offsetHeight},{width:E,height:de},t.placement,Je);g.value=G.placement,B.value={top:G.top,left:G.left,arrow:G.arrowOffset}}function N(){b||(b=requestAnimationFrame(()=>{b=0,ce()}))}function Ee(n){n.pointerType!=="touch"&&(W=!0,Te())}function xe(n){n.pointerType!=="touch"&&(W=!1,le())}function Ae(n){n.pointerType!=="touch"&&(k=!0,clearTimeout(u),u=void 0)}function ke(n){n.pointerType!=="touch"&&(k=!1,le())}let ee=!1;function De(n){ee=n.pointerType==="touch"}function Oe(n){n.pointerType!=="touch"||!ee||(ee=!1,d.value?T():Z())}function _e(n){try{return n.matches(":focus-visible")}catch{return!0}}function Ve(n){const s=n.target;!(s instanceof Element)||!_e(s)||(D=!0,Z())}function Fe(n){const s=n.relatedTarget;s instanceof Node&&a.value?.contains(s)||(D=!1,T())}function pe(n){(n.key==="Escape"||n.key==="Esc")&&(D=!1,W=!1,k=!1,T())}function ue(n){const s=n.target;s instanceof Node&&(a.value?.contains(s)||l.value?.contains(s)||(W=!1,k=!1,D=!1,T()))}function qe(){document.addEventListener("keydown",pe),document.addEventListener("pointerdown",ue,!0),window.addEventListener("scroll",N,{capture:!0,passive:!0}),window.addEventListener("resize",N,{passive:!0})}function Ce(){document.removeEventListener("keydown",pe),document.removeEventListener("pointerdown",ue,!0),window.removeEventListener("scroll",N,{capture:!0}),window.removeEventListener("resize",N),b&&cancelAnimationFrame(b),b=0}return ae(()=>{const n=a.value?.closest("dialog");n&&(v.value=n),c.value=!0,se()}),Se(()=>{se(),t.disabled&&T()}),ne(()=>{T(),r&&Q(r)}),(n,s)=>(Y(),oe("span",{ref_key:"root",ref:a,class:"wp-tooltip-trigger",tabindex:p.value&&!o.disabled?0:void 0,onPointerenter:Ee,onPointerleave:xe,onPointerdown:De,onPointerup:Oe,onFocusin:Ve,onFocusout:Fe},[z(n.$slots,"default",{},void 0,!0),c.value?(Y(),He($e,{key:0,to:v.value},[Re(Le,{name:"wp-tooltip-fade"},{default:Pe(()=>[Me(_("div",{id:e,ref_key:"bubble",ref:l,role:"tooltip",class:he(["wp-tooltip",`wp-tooltip--${g.value}`]),style:we(X.value),onPointerenter:Ae,onPointerleave:ke},[z(n.$slots,"content",{},()=>[Ne(ye(o.text),1)],!0),s[0]||(s[0]=_("span",{class:"wp-tooltip__arrow","aria-hidden":"true"},null,-1))],38),[[Ge,d.value]])]),_:3})],8,["to"])):ve("",!0)],40,Ye))}}),A=Be(U,[["__scopeId","data-v-6074a41f"]]);U.__docgenInfo=Object.assign({displayName:U.name??U.__name},{exportName:"default",displayName:"WpTooltip",description:"",tags:{},props:[{name:"text",description:"Plain-text content. Ignored when the `content` slot is provided.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"placement",description:"Preferred side; flips to the opposite side when there is no room.",required:!1,type:{name:"TooltipPlacement"},defaultValue:{func:!1,value:"'top'"}},{name:"disabled",description:"Disables the tooltip entirely (the trigger is rendered alone).",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"openDelay",description:"Hover delay before opening, in ms. Keyboard focus and touch open at once.",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"300"}},{name:"closeDelay",description:"Grace period after the pointer leaves, in ms.",required:!1,type:{name:"number"},defaultValue:{func:!1,value:"100"}}],slots:[{name:"default",description:"The trigger. Wrapped in a focusable span when it cannot take focus itself."},{name:"content",description:"Rich, NON-interactive content (a few lines, emphasis)."}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpTooltip/WpTooltip.vue"]});const Xe=["aria-labelledby"],Qe={class:"wp-modal__header"},Ze=["id"],et=["aria-label"],tt={class:"wp-modal__body"},ot={key:0,class:"wp-modal__footer"},K=fe({__name:"WpModal",props:{title:{},dark:{type:Boolean,default:!1},maxWidth:{default:"440px"},closeLabel:{default:"Close"}},emits:["close"],setup(o,{emit:t}){const e=t,a=y(null),l=ge();let c="";const v=r=>{r.target===r.currentTarget&&e("close")},p=r=>{r.preventDefault(),e("close")};return ae(()=>{const r=a.value;r&&(c=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden",r.open||r.showModal())}),ne(()=>{document.documentElement.style.overflow=c,a.value?.open&&a.value.close()}),(r,d)=>(Y(),oe("dialog",{ref_key:"dialog",ref:a,class:"wp-modal-overlay","aria-labelledby":be(l),onClick:v,onCancel:p},[_("div",{class:he(["wp-modal",{"wp-modal--dark":o.dark}]),style:we({maxWidth:o.maxWidth})},[_("div",Qe,[_("span",{id:be(l),class:"wp-modal__title"},ye(o.title),9,Ze),_("button",{type:"button",class:"wp-modal__close","aria-label":o.closeLabel,onClick:d[0]||(d[0]=g=>e("close"))},"✕",8,et)]),_("div",tt,[z(r.$slots,"default",{},void 0,!0)]),r.$slots.footer?(Y(),oe("div",ot,[z(r.$slots,"footer",{},void 0,!0)])):ve("",!0)],6)],40,Xe))}}),at=Be(K,[["__scopeId","data-v-79720149"]]);K.__docgenInfo=Object.assign({displayName:K.name??K.__name},{exportName:"default",displayName:"WpModal",description:"",tags:{},props:[{name:"title",required:!0,type:{name:"string"}},{name:"dark",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"maxWidth",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'440px'"}},{name:"closeLabel",description:"Nom du bouton de fermeture, à traduire par l'appelant.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Close'"}}],events:[{name:"close"}],slots:[{name:"default"},{name:"footer"}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpModal/WpModal.vue"]});const{expect:i,userEvent:f,waitFor:m,within:F}=__STORYBOOK_MODULE_TEST__,ct={title:"Components/WpTooltip",component:A,tags:["autodocs"],argTypes:{placement:{control:"select",options:["top","bottom","left","right"]}},args:{text:"Dernière utilisation : 4 décembre 2026",placement:"top",disabled:!1,openDelay:300,closeDelay:100},parameters:{a11y:{test:"error"},docs:{description:{component:"Accessible tooltip (WAI-ARIA APG, WCAG 1.4.13): opens on hover (300 ms), keyboard focus (immediately) and touch tap; closes on leave (100 ms grace, the bubble is hoverable), blur, Escape and a press elsewhere. Non-interactive content only. A non-focusable trigger (badge, icon) is wrapped in a focusable span."}}}},M="padding: 72px 160px; display: flex; gap: 24px; align-items: center; flex-wrap: wrap";function h(o){const t=o.getAttribute("aria-describedby"),e=t?document.getElementById(t):null;if(!e)throw new Error("No tooltip referenced by aria-describedby");return e}function O(o,t){o.dispatchEvent(new PointerEvent(t,{pointerType:"touch",bubbles:!0,isPrimary:!0}))}const x={render:o=>({components:{WpTooltip:A,WpButton:J},setup:()=>({args:o}),template:`
      <div style="${M}">
        <WpTooltip v-bind="args"><WpButton variant="secondary">Activité</WpButton></WpTooltip>
      </div>`}),play:async({canvasElement:o})=>{const e=F(o).getByRole("button",{name:"Activité"}),a=h(e);await i(a).toHaveAttribute("role","tooltip"),await i(e).toHaveAccessibleDescription("Dernière utilisation : 4 décembre 2026"),await i(a).not.toBeVisible(),await f.tab(),await i(e).toHaveFocus(),await m(()=>i(a).toBeVisible()),await f.keyboard("{Escape}"),await m(()=>i(a).not.toBeVisible()),await i(e).toHaveFocus(),await f.tab(),await m(()=>i(e).not.toHaveFocus())}},q={render:x.render,play:async({canvasElement:o})=>{const t=F(o).getByRole("button",{name:"Activité"}),e=h(t);await f.hover(t),await m(()=>i(e).toBeVisible()),await f.unhover(t),await f.hover(e),await new Promise(a=>setTimeout(a,250)),await i(e).toBeVisible(),await f.unhover(e),await m(()=>i(e).not.toBeVisible())}},j={render:o=>({components:{WpTooltip:A,WpButton:J},setup:()=>({args:o}),template:`
      <div style="${M}">
        <WpTooltip v-bind="args" placement="top"    text="En haut"><WpButton variant="secondary">top</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="bottom" text="En bas"><WpButton variant="secondary">bottom</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="left"   text="À gauche"><WpButton variant="secondary">left</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="right"  text="À droite"><WpButton variant="secondary">right</WpButton></WpTooltip>
      </div>`}),play:async({canvasElement:o})=>{const t=F(o);for(const e of["top","bottom","left","right"]){const a=t.getByRole("button",{name:e});await f.tab(),await i(a).toHaveFocus();const l=h(a);await m(()=>i(l).toBeVisible()),await i(l).toHaveClass(`wp-tooltip--${e}`);const c=l.getBoundingClientRect(),v=a.getBoundingClientRect();e==="top"&&await i(c.bottom).toBeLessThanOrEqual(v.top),e==="bottom"&&await i(c.top).toBeGreaterThanOrEqual(v.bottom),e==="left"&&await i(c.right).toBeLessThanOrEqual(v.left),e==="right"&&await i(c.left).toBeGreaterThanOrEqual(v.right)}}},C={args:{text:"Dernière utilisation le 4 décembre 2026 à 18 h 42, depuis l’application mobile. Outils utilisés cette semaine : carnet de vol, préparation de mission, carte des zones, météo aéronautique et planificateur."},render:x.render,play:async({canvasElement:o})=>{const t=F(o).getByRole("button",{name:"Activité"});await f.tab();const e=h(t);await m(()=>i(e).toBeVisible()),await i(e.getBoundingClientRect().width).toBeLessThanOrEqual(280),await i(e.getBoundingClientRect().height).toBeGreaterThan(40)}},S={render:o=>({components:{WpTooltip:A,WpButton:J},setup:()=>({args:o}),template:`
      <div style="${M}">
        <WpTooltip v-bind="args">
          <WpButton variant="secondary">Cette semaine</WpButton>
          <template #content>
            <strong>Actif 5 jours sur 7</strong><br>
            Dernier jour : jeudi 4 décembre<br>
            Outils : carnet de vol, carte
          </template>
        </WpTooltip>
      </div>`})},V={render:o=>({components:{WpTooltip:A,WpBadge:ie},setup:()=>({args:o}),template:`
      <div style="${M}">
        <WpTooltip v-bind="args"><WpBadge label="Actif cette semaine" variant="active" /></WpTooltip>
      </div>`}),play:async({canvasElement:o})=>{const t=o.querySelector(".wp-badge"),e=t.parentElement;await i(e).toHaveAttribute("tabindex","0"),await i(e).toHaveAttribute("aria-describedby"),await i(t).not.toHaveAttribute("aria-describedby"),await f.tab(),await i(e).toHaveFocus(),await m(()=>i(h(e)).toBeVisible())}},H={render:V.render,play:async({canvasElement:o})=>{const t=o.querySelector(".wp-badge"),e=h(t.parentElement);O(t,"pointerdown"),O(t,"pointerup"),await m(()=>i(e).toBeVisible()),O(document.body,"pointerdown"),await m(()=>i(e).not.toBeVisible()),O(t,"pointerdown"),O(t,"pointerup"),await m(()=>i(e).toBeVisible()),O(t,"pointerdown"),O(t,"pointerup"),await m(()=>i(e).not.toBeVisible())}},R={args:{text:"Une infobulle près du bord de l’écran, recalée à l’intérieur."},render:o=>({components:{WpTooltip:A,WpButton:J},setup:()=>({args:o}),template:`
      <div style="display: flex; justify-content: space-between; align-items: flex-start; width: 100%">
        <WpTooltip v-bind="args"><WpButton variant="secondary">Gauche</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="right"><WpButton variant="secondary">Droite</WpButton></WpTooltip>
      </div>`}),play:async({canvasElement:o})=>{const t=F(o);await f.tab();const e=t.getByRole("button",{name:"Gauche"});let a=h(e);await m(()=>i(a).toBeVisible());let l=a.getBoundingClientRect();await i(l.left).toBeGreaterThanOrEqual(8),await i(l.top).toBeGreaterThanOrEqual(8),await f.tab();const c=t.getByRole("button",{name:"Droite"});a=h(c),await m(()=>i(a).toBeVisible()),l=a.getBoundingClientRect(),await i(a).toHaveClass("wp-tooltip--left"),await i(l.right).toBeLessThanOrEqual(document.documentElement.clientWidth-8)}},P={args:{disabled:!0},render:x.render,play:async({canvasElement:o})=>{const t=F(o).getByRole("button",{name:"Activité"});await i(t).not.toHaveAttribute("aria-describedby")}},L={render:o=>({components:{WpTooltip:A,WpModal:at,WpBadge:ie},setup:()=>({args:o}),template:`
      <WpModal title="Membre">
        <WpTooltip v-bind="args"><WpBadge label="Actif" variant="active" /></WpTooltip>
      </WpModal>`}),play:async()=>{const o=document.querySelector("dialog"),t=o.querySelector(".wp-badge").parentElement,e=h(t);await i(o.contains(e)).toBe(!0)}},$={render:o=>({components:{WpTooltip:A,WpBadge:ie},setup(){const t=document.documentElement,e=t.getAttribute("data-theme");return ae(()=>t.setAttribute("data-theme","dark")),ne(()=>{e===null?t.removeAttribute("data-theme"):t.setAttribute("data-theme",e)}),{args:o}},template:`
      <div style="${M}; background: var(--wp-color-dark-bg, #10192C)">
        <WpTooltip v-bind="args"><WpBadge label="SORA" variant="navy" :dot="false" /></WpTooltip>
        <WpTooltip v-bind="args" placement="bottom" text="Actif depuis 12 jours"><WpBadge label="Actif" variant="active" /></WpTooltip>
      </div>`}),parameters:{backgrounds:{default:"dark"}},play:async({canvasElement:o})=>{await f.tab();const t=o.querySelector(".wp-badge").parentElement,e=h(t);await m(()=>i(e).toBeVisible()),await i(getComputedStyle(e).backgroundColor).toBe("rgb(255, 255, 255)")}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTooltip,
      WpButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="\${PAD}">
        <WpTooltip v-bind="args"><WpButton variant="secondary">Activité</WpButton></WpTooltip>
      </div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole('button', {
      name: 'Activité'
    });
    const bubble = bubbleOf(button);
    await expect(bubble).toHaveAttribute('role', 'tooltip');
    await expect(button).toHaveAccessibleDescription('Dernière utilisation : 4 décembre 2026');
    await expect(bubble).not.toBeVisible();
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await waitFor(() => expect(bubble).toBeVisible());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(bubble).not.toBeVisible());
    await expect(button).toHaveFocus();
    await userEvent.tab();
    await waitFor(() => expect(button).not.toHaveFocus());
  }
}`,...x.parameters?.docs?.source},description:{story:"Keyboard: focus opens at once, Escape closes and leaves focus on the trigger.\n`aria-describedby` sits on the real trigger (a button is focusable).",...x.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Activité'
    });
    const bubble = bubbleOf(button);
    await userEvent.hover(button);
    await waitFor(() => expect(bubble).toBeVisible());
    await userEvent.unhover(button);
    await userEvent.hover(bubble);
    await new Promise(r => setTimeout(r, 250));
    await expect(bubble).toBeVisible();
    await userEvent.unhover(bubble);
    await waitFor(() => expect(bubble).not.toBeVisible());
  }
}`,...q.parameters?.docs?.source},description:{story:"Hover: opens after the delay, stays open while the pointer is on the bubble.",...q.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTooltip,
      WpButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="\${PAD}">
        <WpTooltip v-bind="args" placement="top"    text="En haut"><WpButton variant="secondary">top</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="bottom" text="En bas"><WpButton variant="secondary">bottom</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="left"   text="À gauche"><WpButton variant="secondary">left</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="right"  text="À droite"><WpButton variant="secondary">right</WpButton></WpTooltip>
      </div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    for (const side of ['top', 'bottom', 'left', 'right'] as const) {
      const button = c.getByRole('button', {
        name: side
      });
      await userEvent.tab();
      await expect(button).toHaveFocus();
      const bubble = bubbleOf(button);
      await waitFor(() => expect(bubble).toBeVisible());
      await expect(bubble).toHaveClass(\`wp-tooltip--\${side}\`);
      const b = bubble.getBoundingClientRect();
      const t = button.getBoundingClientRect();
      if (side === 'top') await expect(b.bottom).toBeLessThanOrEqual(t.top);
      if (side === 'bottom') await expect(b.top).toBeGreaterThanOrEqual(t.bottom);
      if (side === 'left') await expect(b.right).toBeLessThanOrEqual(t.left);
      if (side === 'right') await expect(b.left).toBeGreaterThanOrEqual(t.right);
    }
  }
}`,...j.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Dernière utilisation le 4 décembre 2026 à 18 h 42, depuis l’application mobile. ' + 'Outils utilisés cette semaine : carnet de vol, préparation de mission, carte des zones, ' + 'météo aéronautique et planificateur.'
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Activité'
    });
    await userEvent.tab();
    const bubble = bubbleOf(button);
    await waitFor(() => expect(bubble).toBeVisible());
    await expect(bubble.getBoundingClientRect().width).toBeLessThanOrEqual(280);
    await expect(bubble.getBoundingClientRect().height).toBeGreaterThan(40);
  }
}`,...C.parameters?.docs?.source},description:{story:"Long text wraps within 280 px.",...C.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTooltip,
      WpButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="\${PAD}">
        <WpTooltip v-bind="args">
          <WpButton variant="secondary">Cette semaine</WpButton>
          <template #content>
            <strong>Actif 5 jours sur 7</strong><br>
            Dernier jour : jeudi 4 décembre<br>
            Outils : carnet de vol, carte
          </template>
        </WpTooltip>
      </div>\`
  })
}`,...S.parameters?.docs?.source},description:{story:"Rich, non-interactive content through the `content` slot.",...S.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTooltip,
      WpBadge
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="\${PAD}">
        <WpTooltip v-bind="args"><WpBadge label="Actif cette semaine" variant="active" /></WpTooltip>
      </div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const badge = canvasElement.querySelector('.wp-badge')!;
    const wrapper = badge.parentElement!;
    await expect(wrapper).toHaveAttribute('tabindex', '0');
    await expect(wrapper).toHaveAttribute('aria-describedby');
    await expect(badge).not.toHaveAttribute('aria-describedby');
    await userEvent.tab();
    await expect(wrapper).toHaveFocus();
    await waitFor(() => expect(bubbleOf(wrapper)).toBeVisible());
  }
}`,...V.parameters?.docs?.source},description:{story:'A badge cannot take focus: the component wraps it in a span with `tabindex="0"`,\nwhich carries `aria-describedby`.',...V.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: NonFocusableTrigger.render,
  play: async ({
    canvasElement
  }) => {
    const badge = canvasElement.querySelector('.wp-badge')!;
    const bubble = bubbleOf(badge.parentElement!);
    touch(badge, 'pointerdown');
    touch(badge, 'pointerup');
    await waitFor(() => expect(bubble).toBeVisible());
    touch(document.body, 'pointerdown');
    await waitFor(() => expect(bubble).not.toBeVisible());
    // A second tap on the trigger toggles: open, then closed.
    touch(badge, 'pointerdown');
    touch(badge, 'pointerup');
    await waitFor(() => expect(bubble).toBeVisible());
    touch(badge, 'pointerdown');
    touch(badge, 'pointerup');
    await waitFor(() => expect(bubble).not.toBeVisible());
  }
}`,...H.parameters?.docs?.source},description:{story:"Touch: a tap opens, a tap elsewhere closes.",...H.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'Une infobulle près du bord de l’écran, recalée à l’intérieur.'
  },
  render: args => ({
    components: {
      WpTooltip,
      WpButton
    },
    setup: () => ({
      args
    }),
    template: \`
      <div style="display: flex; justify-content: space-between; align-items: flex-start; width: 100%">
        <WpTooltip v-bind="args"><WpButton variant="secondary">Gauche</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="right"><WpButton variant="secondary">Droite</WpButton></WpTooltip>
      </div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.tab();
    const left = c.getByRole('button', {
      name: 'Gauche'
    });
    let bubble = bubbleOf(left);
    await waitFor(() => expect(bubble).toBeVisible());
    let b = bubble.getBoundingClientRect();
    await expect(b.left).toBeGreaterThanOrEqual(8);
    await expect(b.top).toBeGreaterThanOrEqual(8);
    await userEvent.tab();
    const right = c.getByRole('button', {
      name: 'Droite'
    });
    bubble = bubbleOf(right);
    await waitFor(() => expect(bubble).toBeVisible());
    b = bubble.getBoundingClientRect();
    await expect(bubble).toHaveClass('wp-tooltip--left');
    await expect(b.right).toBeLessThanOrEqual(document.documentElement.clientWidth - 8);
  }
}`,...R.parameters?.docs?.source},description:{story:"Near the viewport edges: the bubble flips and shifts back inside, the arrow still points at the trigger.",...R.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    const button = within(canvasElement).getByRole('button', {
      name: 'Activité'
    });
    await expect(button).not.toHaveAttribute('aria-describedby');
  }
}`,...P.parameters?.docs?.source},description:{story:"`disabled`: no bubble, no description, the trigger is left untouched.",...P.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTooltip,
      WpModal,
      WpBadge
    },
    setup: () => ({
      args
    }),
    template: \`
      <WpModal title="Membre">
        <WpTooltip v-bind="args"><WpBadge label="Actif" variant="active" /></WpTooltip>
      </WpModal>\`
  }),
  play: async () => {
    const dialog = document.querySelector('dialog')!;
    const wrapper = dialog.querySelector('.wp-badge')!.parentElement!;
    const bubble = bubbleOf(wrapper);
    await expect(dialog.contains(bubble)).toBe(true);
  }
}`,...L.parameters?.docs?.source},description:{story:"Inside a WpModal: the native `<dialog>` sits in the top layer, so the bubble is\nteleported into the dialog rather than into `body`, where it would be hidden.",...L.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTooltip,
      WpBadge
    },
    setup() {
      const root = document.documentElement;
      const previous = root.getAttribute('data-theme');
      onMounted(() => root.setAttribute('data-theme', 'dark'));
      onBeforeUnmount(() => {
        if (previous === null) root.removeAttribute('data-theme');else root.setAttribute('data-theme', previous);
      });
      return {
        args
      };
    },
    template: \`
      <div style="\${PAD}; background: var(--wp-color-dark-bg, #10192C)">
        <WpTooltip v-bind="args"><WpBadge label="SORA" variant="navy" :dot="false" /></WpTooltip>
        <WpTooltip v-bind="args" placement="bottom" text="Actif depuis 12 jours"><WpBadge label="Actif" variant="active" /></WpTooltip>
      </div>\`
  }),
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  play: async ({
    canvasElement
  }) => {
    await userEvent.tab();
    const wrapper = canvasElement.querySelector('.wp-badge')!.parentElement!;
    const bubble = bubbleOf(wrapper);
    await waitFor(() => expect(bubble).toBeVisible());
    await expect(getComputedStyle(bubble).backgroundColor).toBe('rgb(255, 255, 255)');
  }
}`,...$.parameters?.docs?.source},description:{story:'Dark theme. The bubble is teleported out of the story, so the theme is set the\nway the app sets it: `data-theme="dark"` on `<html>`.',...$.parameters?.docs?.description}}};const pt=["Default","Hover","Placements","LongText","RichContent","NonFocusableTrigger","Touch","ScreenEdge","Disabled","InModal","Dark"];export{$ as Dark,x as Default,P as Disabled,q as Hover,L as InModal,C as LongText,V as NonFocusableTrigger,j as Placements,S as RichContent,R as ScreenEdge,H as Touch,pt as __namedExportsOrder,ct as default};
