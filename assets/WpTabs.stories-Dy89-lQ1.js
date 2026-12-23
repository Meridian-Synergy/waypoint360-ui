import{d as B,l as k,M as E,e as d,f,F as L,k as O,h as x,o as u,v as R,w as C,t as y,g as S,p as q,x as A,n as H,C as W}from"./iframe-eUscR5kL.js";import{_ as P}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";const M=["aria-label"],N={class:"wp-tabs__label"},V={key:0,class:"wp-tabs__count"},D=["aria-current","data-tab","onClick"],G={class:"wp-tabs__label"},I={key:0,class:"wp-tabs__count"},w=B({__name:"WpTabs",props:{items:{},current:{default:""},ariaLabel:{default:"Tabs"},as:{default:"a"}},emits:["select"],setup(e,{emit:a}){const s=e,n=a,o=x(null);function i(){const c=o.value?.querySelector('[aria-current="page"]'),l=o.value;if(!c||!l)return;const t=c.offsetLeft-l.offsetLeft;(t<l.scrollLeft||t+c.offsetWidth>l.scrollLeft+l.clientWidth)&&(l.scrollLeft=Math.max(0,t-16))}k(i),E([()=>s.current,()=>s.items],()=>W(i),{deep:!0});const g=c=>s.as==="a"?{href:c.to}:{to:c.to};return(c,l)=>(u(),d("nav",{class:"wp-tabs","aria-label":e.ariaLabel},[f("ul",{ref_key:"bar",ref:o,class:"wp-tabs__bar"},[(u(!0),d(L,null,O(e.items,t=>(u(),d("li",{key:t.key,class:"wp-tabs__item"},[t.to?(u(),R(A(e.as),q({key:0,ref_for:!0},g(t),{class:["wp-tabs__tab",{"wp-tabs__tab--current":t.key===e.current}],"aria-current":t.key===e.current?"page":void 0,"data-tab":t.key}),{default:C(()=>[f("span",N,y(t.label),1),t.count!==void 0&&t.count!==""?(u(),d("span",V,y(t.count),1)):S("",!0)]),_:2},1040,["class","aria-current","data-tab"])):(u(),d("button",{key:1,type:"button",class:H(["wp-tabs__tab",{"wp-tabs__tab--current":t.key===e.current}]),"aria-current":t.key===e.current?"page":void 0,"data-tab":t.key,onClick:U=>n("select",t.key)},[f("span",G,y(t.label),1),t.count!==void 0&&t.count!==""?(u(),d("span",I,y(t.count),1)):S("",!0)],10,D))]))),128))],512)],8,M))}}),_=P(w,[["__scopeId","data-v-96b8894e"]]);w.__docgenInfo=Object.assign({displayName:w.name??w.__name},{exportName:"default",displayName:"WpTabs",description:"",tags:{},props:[{name:"items",required:!0,type:{name:"Array",elements:[{name:"WpTabItem"}]}},{name:"current",description:"Key of the current tab.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"ariaLabel",description:"Accessible name of the navigation landmark.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Tabs'"}},{name:"as",description:"Link component for tabs with `to` (e.g. NuxtLink). Plain `a` with `href` by default.",required:!1,type:{name:"union",elements:[{name:"string"},{name:"Component"}]},defaultValue:{func:!1,value:"'a'"}}],events:[{name:"select",type:{names:["string"]}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpTabs/WpTabs.vue"]});const{expect:r,fn:F,userEvent:K,within:T}=__STORYBOOK_MODULE_TEST__,$={title:"Components/WpTabs",component:_,tags:["autodocs"]},v=[{key:"overview",label:"Vue d’ensemble",to:"#overview"},{key:"analysis",label:"Analyse",to:"#analysis",count:"3/11"},{key:"demonstration",label:"Démonstration",to:"#demonstration",count:"12/48"},{key:"filing",label:"Dépôt METEOR",to:"#filing",count:"1/4"}],p={args:{items:v,current:"demonstration",ariaLabel:"Parties de la SORA"},play:async({canvasElement:e})=>{const s=T(e).getByRole("navigation",{name:"Parties de la SORA"}),n=T(s).getAllByRole("link");await r(n).toHaveLength(4);const o=n.filter(i=>i.getAttribute("aria-current")==="page");await r(o).toHaveLength(1),await r(o[0]).toHaveTextContent("Démonstration"),await r(o[0]).toHaveTextContent("12/48"),await r(n[0]).toHaveAttribute("href","#overview")}},b={args:{items:[{key:"a",label:"Liste"},{key:"b",label:"Carte"}],current:"a",ariaLabel:"Vues",onSelect:F()},play:async({canvasElement:e,args:a})=>{const s=T(e);await K.click(s.getByRole("button",{name:"Carte"})),await r(a.onSelect).toHaveBeenCalledWith("b");const n=e.querySelector(".wp-tabs__bar");await r(n.scrollHeight).toBeLessThanOrEqual(n.clientHeight)}},m={args:{items:v,current:"filing",ariaLabel:"Parties de la SORA"},render:e=>({components:{WpTabs:_},setup:()=>({args:e}),template:'<div data-testid="phone" style="width: 342px"><WpTabs v-bind="args" /></div>'}),play:async({canvasElement:e})=>{const a=e.querySelector('[data-testid="phone"]'),s=a.querySelector(".wp-tabs"),n=a.querySelector(".wp-tabs__bar");await r(s.getBoundingClientRect().width).toBeLessThanOrEqual(a.clientWidth+.5),await r(n.scrollWidth).toBeGreaterThan(n.clientWidth);const o=n.querySelector('[aria-current="page"]'),i=n.getBoundingClientRect(),g=o.getBoundingClientRect();await r(g.right).toBeLessThanOrEqual(i.right+.5),await r(g.left).toBeGreaterThanOrEqual(i.left-.5)}},h={render:()=>({components:{WpTabs:_},setup(){const e=x(v.map(a=>({...a,count:void 0})));return k(()=>setTimeout(()=>{e.value=v.map(a=>({...a,count:a.count}))},50)),{items:e}},template:'<div data-testid="phone" style="width: 342px"><WpTabs :items="items" current="demonstration" aria-label="Parties de la SORA" /></div>'}),play:async({canvasElement:e})=>{const a=e.querySelector(".wp-tabs__bar");await new Promise(i=>setTimeout(i,200));const s=a.querySelector('[aria-current="page"]');await r(s).toHaveTextContent("12/48");const n=a.getBoundingClientRect(),o=s.getBoundingClientRect();await r(o.right).toBeLessThanOrEqual(n.right+.5),await r(o.left).toBeGreaterThanOrEqual(n.left-.5)}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: SORA_TABS,
    current: 'demonstration',
    ariaLabel: 'Parties de la SORA'
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const nav = c.getByRole('navigation', {
      name: 'Parties de la SORA'
    });
    const links = within(nav).getAllByRole('link');
    await expect(links).toHaveLength(4);
    const current = links.filter(l => l.getAttribute('aria-current') === 'page');
    await expect(current).toHaveLength(1);
    await expect(current[0]).toHaveTextContent('Démonstration');
    await expect(current[0]).toHaveTextContent('12/48');
    await expect(links[0]).toHaveAttribute('href', '#overview');
  }
}`,...p.parameters?.docs?.source},description:{story:'Each tab is a link; the current one is announced with `aria-current="page"`.',...p.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      key: 'a',
      label: 'Liste'
    }, {
      key: 'b',
      label: 'Carte'
    }],
    current: 'a',
    ariaLabel: 'Vues',
    onSelect: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole('button', {
      name: 'Carte'
    }));
    await expect(args.onSelect).toHaveBeenCalledWith('b');
    // ⚠️ The bar scrolls sideways, so any overflow downwards makes it scroll vertically too:
    // with classic scrollbars (Windows) it showed arrows under two tabs (agri, 23/12).
    const bar = canvasElement.querySelector('.wp-tabs__bar') as HTMLElement;
    await expect(bar.scrollHeight).toBeLessThanOrEqual(bar.clientHeight);
  }
}`,...b.parameters?.docs?.source},description:{story:"Without `to`, a tab is a button and emits `select`.",...b.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: SORA_TABS,
    current: 'filing',
    ariaLabel: 'Parties de la SORA'
  },
  render: args => ({
    components: {
      WpTabs
    },
    setup: () => ({
      args
    }),
    template: '<div data-testid="phone" style="width: 342px"><WpTabs v-bind="args" /></div>'
  }),
  play: async ({
    canvasElement
  }) => {
    const box = canvasElement.querySelector<HTMLElement>('[data-testid="phone"]')!;
    const nav = box.querySelector<HTMLElement>('.wp-tabs')!;
    const bar = box.querySelector<HTMLElement>('.wp-tabs__bar')!;
    await expect(nav.getBoundingClientRect().width).toBeLessThanOrEqual(box.clientWidth + 0.5);
    await expect(bar.scrollWidth).toBeGreaterThan(bar.clientWidth);
    const current = bar.querySelector<HTMLElement>('[aria-current="page"]')!;
    const b = bar.getBoundingClientRect();
    const r = current.getBoundingClientRect();
    await expect(r.right).toBeLessThanOrEqual(b.right + 0.5);
    await expect(r.left).toBeGreaterThanOrEqual(b.left - 0.5);
  }
}`,...m.parameters?.docs?.source},description:{story:`⚠️ ON A PHONE THE BAR SCROLLS, NOT THE PAGE. Measured, not assumed: inside a 342 px
box (390 minus two 24 px gutters), the navigation must stay within the box, and the
current tab, the last one here, must be scrolled into view.`,...m.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      WpTabs
    },
    setup() {
      const items = ref(SORA_TABS.map(t => ({
        ...t,
        count: undefined as string | undefined
      })));
      onMounted(() => setTimeout(() => {
        items.value = SORA_TABS.map(t => ({
          ...t,
          count: t.count
        }));
      }, 50));
      return {
        items
      };
    },
    template: '<div data-testid="phone" style="width: 342px"><WpTabs :items="items" current="demonstration" aria-label="Parties de la SORA" /></div>'
  }),
  play: async ({
    canvasElement
  }) => {
    const bar = canvasElement.querySelector<HTMLElement>('.wp-tabs__bar')!;
    await new Promise(r => setTimeout(r, 200));
    const current = bar.querySelector<HTMLElement>('[aria-current="page"]')!;
    await expect(current).toHaveTextContent('12/48');
    const b = bar.getBoundingClientRect();
    const r = current.getBoundingClientRect();
    await expect(r.right).toBeLessThanOrEqual(b.right + 0.5);
    await expect(r.left).toBeGreaterThanOrEqual(b.left - 0.5);
  }
}`,...h.parameters?.docs?.source},description:{story:`⚠️ COUNTERS ARRIVING AFTER THE FIRST RENDER. Measured in waypoint360-app on 2026-11-15: the
counters come from a second request, widen every tab, and the current tab, revealed at
mount, ended up cut at the right edge of a phone screen.`,...h.parameters?.docs?.description}}};const J=["Links","Buttons","OnPhone","OnPhoneWithLateCounts"];export{b as Buttons,p as Links,m as OnPhone,h as OnPhoneWithLateCounts,J as __namedExportsOrder,$ as default};
