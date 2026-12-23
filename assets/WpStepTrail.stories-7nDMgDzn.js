import{d as E,K as C,e as l,F as S,k as A,n as k,L as P,j as R,o as c,f as p,t as u,g as T,h as f}from"./iframe-eUscR5kL.js";import{_ as W}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";const L=["aria-label"],V=["id","aria-selected","aria-controls","tabindex","data-tour","onClick","onKeydown"],N={class:"trail__dot","aria-hidden":"true"},O={class:"trail__body"},$={class:"trail__label"},F={key:0,class:"trail__note"},K=["aria-label"],M=["aria-current"],I={class:"trail__dot","aria-hidden":"true"},D={class:"trail__body"},j={class:"trail__label"},z={key:0,class:"trail__note"},b=E({__name:"WpStepTrail",props:P({steps:{},label:{},interactive:{type:Boolean,default:!1},sticky:{type:Boolean,default:!1},idPrefix:{default:"step"},tourPrefix:{default:null}},{modelValue:{required:!0},modelModifiers:{}}),emits:["update:modelValue"],setup(t){const o=t,a=C(t,"modelValue"),h=f([]),q=R(()=>!o.interactive||o.steps.length>1);function g(s,i){return s.state==="done"?"✓":String(i+1)}function w(s,i){return{"trail__step--active":s.key===a.value,"trail__step--done":s.state==="done","trail__step--partial":s.state==="partial","trail__step--linked":i<o.steps.length-1&&s.state==="done"}}function B(s,i){const e=o.steps.length-1;let n=i;if(s.key==="ArrowRight")n=i===e?0:i+1;else if(s.key==="ArrowLeft")n=i===0?e:i-1;else if(s.key==="Home")n=0;else if(s.key==="End")n=e;else return;s.preventDefault(),a.value=o.steps[n].key,h.value[n]?.focus()}return(s,i)=>t.interactive&&q.value?(c(),l("div",{key:0,class:k(["trail trail--interactive",{"trail--sticky":t.sticky}]),role:"tablist","aria-label":t.label},[(c(!0),l(S,null,A(t.steps,(e,n)=>(c(),l("button",{id:`${t.idPrefix}-tab-${e.key}`,key:e.key,ref_for:!0,ref_key:"buttons",ref:h,type:"button",role:"tab",class:k(["trail__step",w(e,n)]),"aria-selected":e.key===a.value,"aria-controls":`${t.idPrefix}-panel-${e.key}`,tabindex:e.key===a.value?0:-1,"data-tour":t.tourPrefix?`${t.tourPrefix}-${e.key}`:void 0,onClick:x=>a.value=e.key,onKeydown:x=>B(x,n)},[p("span",N,u(g(e,n)),1),p("span",O,[p("span",$,u(e.label),1),e.note?(c(),l("span",F,u(e.note),1)):T("",!0)])],42,V))),128))],10,L)):(c(),l("div",{key:1,class:"trail","aria-label":t.label},[(c(!0),l(S,null,A(t.steps,(e,n)=>(c(),l("div",{key:e.key,class:k(["trail__step",w(e,n)]),"aria-current":e.key===a.value?"step":void 0},[p("span",I,u(g(e,n)),1),p("span",D,[p("span",j,u(e.label),1),e.note?(c(),l("span",z,u(e.note),1)):T("",!0)])],10,M))),128))],8,K))}}),_=W(b,[["__scopeId","data-v-35ed3fbd"]]);b.__docgenInfo=Object.assign({displayName:b.name??b.__name},{exportName:"default",displayName:"WpStepTrail",description:"",tags:{},props:[{name:"steps",required:!0,type:{name:"Array",elements:[{name:"WpStep"}]}},{name:"label",description:"Named for screen readers: « steps » alone does not say of what.",required:!0,type:{name:"string"}},{name:"interactive",description:"Renders a navigable tablist instead of a progress indicator.",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"sticky",description:"Sticks the trail to the top of the long page it drives.",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"idPrefix",description:"Prefix of the tab and panel ids (`<prefix>-tab-<key>`, `<prefix>-panel-<key>`).",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'step'"}},{name:"tourPrefix",description:'When set, each tab carries `data-tour="<prefix>-<key>"` for guided tours.',required:!1,type:{name:"union",elements:[{name:"string"},{name:"null"}]},defaultValue:{func:!1,value:"null"}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpStepTrail/WpStepTrail.vue"]});const{expect:r,userEvent:H,within:v}=__STORYBOOK_MODULE_TEST__,Q={title:"Components/WpStepTrail",component:_,tags:["autodocs"]},U=[{key:"draft",label:"Préparation",state:"done"},{key:"signed",label:"Constat signé"},{key:"final",label:"Mesure définitive"},{key:"validated",label:"Validé"}],d={render:()=>({components:{WpStepTrail:_},setup:()=>({steps:U,current:f("signed")}),template:'<WpStepTrail v-model="current" :steps="steps" label="Avancement du dossier" />'}),play:async({canvasElement:t})=>{const o=v(t);await r(o.queryAllByRole("tab")).toHaveLength(0),await r(o.queryAllByRole("button")).toHaveLength(0);const a=t.querySelectorAll('[aria-current="step"]');await r(a).toHaveLength(1),await r(a[0]).toHaveTextContent("Constat signé"),await r(t.querySelector(".trail__step--done .trail__dot")).toHaveTextContent("✓"),await r(a[0].querySelector(".trail__dot")).toHaveTextContent("2")}},y={render:()=>({components:{WpStepTrail:_},setup:()=>({steps:[{key:"prep",label:"Préparation",note:"2/3",state:"partial"},{key:"flight",label:"Vol",state:"todo"},{key:"report",label:"Restitution",state:"done"}],current:f("prep")}),template:'<WpStepTrail v-model="current" :steps="steps" label="Étapes de l’intervention" interactive id-prefix="etape" tour-prefix="intervention-etape" />'}),play:async({canvasElement:t})=>{const o=v(t),a=v(o.getByRole("tablist",{name:"Étapes de l’intervention"})).getAllByRole("tab");await r(a).toHaveLength(3),await r(a[0]).toHaveAttribute("id","etape-tab-prep"),await r(a[0]).toHaveAttribute("aria-controls","etape-panel-prep"),await r(a[0]).toHaveAttribute("data-tour","intervention-etape-prep"),await H.click(a[2]),await r(a[2]).toHaveAttribute("aria-selected","true"),await H.keyboard("{ArrowRight}"),await r(a[0]).toHaveAttribute("aria-selected","true"),await r(a[0]).toHaveFocus()}},m={render:()=>({components:{WpStepTrail:_},setup:()=>({steps:[{key:"only",label:"Seule étape"}],current:f("only")}),template:'<WpStepTrail v-model="current" :steps="steps" label="Étapes" interactive />'}),play:async({canvasElement:t})=>{await r(v(t).queryByRole("tablist")).toBeNull()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      WpStepTrail
    },
    setup: () => ({
      steps: CASE_STEPS,
      current: ref('signed')
    }),
    template: '<WpStepTrail v-model="current" :steps="steps" label="Avancement du dossier" />'
  }),
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.queryAllByRole('tab')).toHaveLength(0);
    await expect(c.queryAllByRole('button')).toHaveLength(0);
    const current = canvasElement.querySelectorAll('[aria-current="step"]');
    await expect(current).toHaveLength(1);
    await expect(current[0]).toHaveTextContent('Constat signé');
    // A done step shows a tick, the others keep their number.
    await expect(canvasElement.querySelector('.trail__step--done .trail__dot')).toHaveTextContent('✓');
    await expect(current[0]!.querySelector('.trail__dot')).toHaveTextContent('2');
  }
}`,...d.parameters?.docs?.source},description:{story:'Progress indicator: nothing is clickable, the current step is announced with `aria-current="step"`.',...d.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      WpStepTrail
    },
    setup: () => ({
      steps: [{
        key: 'prep',
        label: 'Préparation',
        note: '2/3',
        state: 'partial' as const
      }, {
        key: 'flight',
        label: 'Vol',
        state: 'todo' as const
      }, {
        key: 'report',
        label: 'Restitution',
        state: 'done' as const
      }],
      current: ref('prep')
    }),
    template: '<WpStepTrail v-model="current" :steps="steps" label="Étapes de l’intervention" interactive id-prefix="etape" tour-prefix="intervention-etape" />'
  }),
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const tabs = within(c.getByRole('tablist', {
      name: 'Étapes de l’intervention'
    })).getAllByRole('tab');
    await expect(tabs).toHaveLength(3);
    await expect(tabs[0]).toHaveAttribute('id', 'etape-tab-prep');
    await expect(tabs[0]).toHaveAttribute('aria-controls', 'etape-panel-prep');
    await expect(tabs[0]).toHaveAttribute('data-tour', 'intervention-etape-prep');
    await userEvent.click(tabs[2]!);
    await expect(tabs[2]).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{ArrowRight}');
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    await expect(tabs[0]).toHaveFocus();
  }
}`,...y.parameters?.docs?.source},description:{story:"Tablist: any step opens, arrows move between steps, states need not be monotone.",...y.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: {
      WpStepTrail
    },
    setup: () => ({
      steps: [{
        key: 'only',
        label: 'Seule étape'
      }],
      current: ref('only')
    }),
    template: '<WpStepTrail v-model="current" :steps="steps" label="Étapes" interactive />'
  }),
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('tablist')).toBeNull();
  }
}`,...m.parameters?.docs?.source},description:{story:"A single tab offers no choice: the interactive trail hides itself.",...m.parameters?.docs?.description}}};const X=["Progress","Interactive","SingleTab"];export{y as Interactive,d as Progress,m as SingleTab,X as __namedExportsOrder,Q as default};
