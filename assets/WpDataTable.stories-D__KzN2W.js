import{d as W,e as l,v as C,r as f,f as o,t as w,g as v,F as h,k as B,n as x,q as O,o as n,s as q,I as _,h as R}from"./iframe-Bql9wZtJ.js";import{W as I}from"./WpLoadingState-DlGSdp4s.js";import{_ as $}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";import"./WpSpinner-DgeIv9Mc.js";const F={key:1,class:"wp-data-table__empty"},H={key:2,class:"wp-data-table__scroll"},U={class:"wp-data-table"},j={key:0,class:"wp-data-table__toggle",scope:"col"},K={class:"wp-data-table__sr"},M={key:0,class:"wp-data-table__toggle"},G=["aria-expanded","aria-controls","aria-label","onClick"],P=["id"],Q=["colspan"],T=W({__name:"WpDataTable",props:{columns:{},rows:{},rowKey:{default:"id"},loading:{type:Boolean,default:!1},loadingLabel:{default:""},emptyLabel:{default:""},rowClass:{},surface:{type:Boolean,default:!0},expandable:{type:Function,default:void 0},expandLabel:{default:""}},setup(e){const u=e,i=O(),m=R(new Set);function E(t){const r=new Set(m.value);r.has(t)?r.delete(t):r.add(t),m.value=r}function p(t,r){const a=t[u.rowKey];return typeof a=="string"||typeof a=="number"?a:r}function N(t){return{"wp-data-table__num":!!t.numeric,"wp-data-table__actions":!!t.actions,"wp-data-table__grow":!!t.grow}}return(t,r)=>(n(),l("div",{class:x(["wp-data-table-wrap",{"wp-data-table-wrap--surface":e.surface}])},[e.loading?(n(),C(I,{key:0,label:e.loadingLabel},null,8,["label"])):e.rows.length?(n(),l("div",H,[o("table",U,[o("thead",null,[o("tr",null,[e.expandable?(n(),l("th",j,[o("span",K,w(e.expandLabel),1)])):v("",!0),(n(!0),l(h,null,B(e.columns,a=>(n(),l("th",{key:a.key,class:x(N(a)),scope:"col"},[f(t.$slots,`header-${a.key}`,{column:a},()=>[q(w(a.label),1)],!0)],2))),128))])]),o("tbody",null,[(n(!0),l(h,null,B(e.rows,(a,s)=>(n(),l(h,{key:p(a,s)},[o("tr",{class:x([e.rowClass?.(a,s),{"wp-data-table__row--open":m.value.has(p(a,s))}])},[e.expandable?(n(),l("td",M,[e.expandable(a,s)?(n(),l("button",{key:0,type:"button",class:"wp-data-table__toggle-btn","aria-expanded":m.value.has(p(a,s)),"aria-controls":`${_(i)}-detail-${s}`,"aria-label":e.expandLabel,"data-testid":"wp-data-table-toggle",onClick:d=>E(p(a,s))},[...r[0]||(r[0]=[o("span",{class:"wp-data-table__chevron","aria-hidden":"true"},null,-1)])],8,G)):v("",!0)])):v("",!0),(n(!0),l(h,null,B(e.columns,d=>(n(),l("td",{key:d.key,class:x(N(d))},[f(t.$slots,`cell-${d.key}`,{row:a,column:d,index:s},()=>[q(w(a[d.key]),1)],!0)],2))),128))],2),e.expandable&&m.value.has(p(a,s))&&e.expandable(a,s)?(n(),l("tr",{key:0,id:`${_(i)}-detail-${s}`,class:"wp-data-table__detail","data-testid":"wp-data-table-detail"},[o("td",{colspan:e.columns.length+1},[f(t.$slots,"row-detail",{row:a,index:s},void 0,!0)],8,Q)],8,P)):v("",!0)],64))),128))])])])):(n(),l("div",F,[f(t.$slots,"empty",{},()=>[q(w(e.emptyLabel),1)],!0)]))],2))}}),D=$(T,[["__scopeId","data-v-96d8b763"]]);T.__docgenInfo=Object.assign({displayName:T.name??T.__name},{exportName:"default",displayName:"WpDataTable",description:"",tags:{},props:[{name:"columns",required:!0,type:{name:"Array",elements:[{name:"WpColumn"}]}},{name:"rows",required:!0,type:{name:"Array",elements:[{name:"T"}]}},{name:"rowKey",description:"Champ servant de clé de ligne.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'id'"}},{name:"loading",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"false"}},{name:"loadingLabel",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"emptyLabel",description:"Message quand il n'y a rien à montrer — jamais un tableau vide et muet.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"rowClass",description:`Classe posée sur chaque ligne — un état qui teinte la LIGNE entière, comme
une fiche retirée de l'annuaire, ne s'exprime pas dans une cellule.

⚠️ Il n'y a volontairement PAS de \`@click\` de ligne. Une ligne cliquable
n'est atteignable qu'à la souris : ni tabulation, ni Entrée, rien d'annoncé
par un lecteur d'écran. Le lien va dans une cellule, où il est un vrai lien.`,required:!1,type:{name:"TSFunctionType"}},{name:"surface",description:"Dessine la carte. À passer à `false` quand le tableau partage déjà une\nsurface avec d'autres éléments : une carte dans une carte se voit.",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"true"}},{name:"expandable",description:"Lignes qui s'ouvrent sur un détail (emplacement `#row-detail`). Le bouton vit dans une\npremière colonne étroite, sur les seules lignes où la fonction rend `true`.\n\n⚠️ UN VRAI BOUTON, PAS LA LIGNE CLIQUABLE : même raison que l'absence de `@click` de\nligne. `expandLabel` est obligatoire avec lui, sinon le bouton n'annonce rien.",required:!1,type:{name:"TSFunctionType"},defaultValue:{func:!1,value:"undefined"}},{name:"expandLabel",description:"Nom accessible du bouton d'ouverture (le design system ne traduit pas).",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}}],slots:[{name:"empty"},{name:"`header-${c.key}`",scoped:!0,bindings:[{name:"name",title:"binding"},{name:"column",title:"binding"}]},{name:"`cell-${c.key}`",scoped:!0,bindings:[{name:"name",title:"binding"},{name:"row",title:"binding"},{name:"column",title:"binding"},{name:"index",title:"binding"}]},{name:"row-detail",scoped:!0,bindings:[{name:"row",title:"binding"},{name:"index",title:"binding"}]}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpDataTable/WpDataTable.vue"]});const{expect:c,userEvent:S,within:z}=__STORYBOOK_MODULE_TEST__,ae={title:"Components/WpDataTable",component:D,tags:["autodocs"]},A=[{key:"name",label:"Nom",grow:!0},{key:"city",label:"Lieu"},{key:"flights",label:"Vols",numeric:!0},{key:"actions",actions:!0}],V=[{id:"1",name:"@DRONE",city:"Boulogne-Billancourt",flights:128},{id:"2",name:"AÉRO DRONE",city:"Toulouse",flights:42},{id:"3",name:"AIRLAB INNOVATIONS ET DRONES",city:"Budelière",flights:7}],L={args:{columns:A,rows:V,emptyLabel:"Aucun résultat"},render:e=>({components:{WpDataTable:D},setup:()=>({args:e}),template:`
      <WpDataTable v-bind="args">
        <template #cell-actions>
          <button type="button">Modifier</button>
        </template>
      </WpDataTable>`})},b={args:{columns:A,rows:V,surface:!1,emptyLabel:"Aucun résultat"}},g={args:{columns:A,rows:[],emptyLabel:"Aucun club ne correspond à cette recherche."}},k={args:{columns:A,rows:[],loading:!0,loadingLabel:"Chargement…"}},y={args:{columns:[{key:"name",label:"Nom",grow:!0},{key:"flights",label:"Vols",numeric:!0}],rows:[{id:"1",name:"AÉRO DRONE",flights:3,detail:["12/12 · 24 min","13/12 · 31 min","13/12 · 9 min"]},{id:"2",name:"AIRLAB",flights:1,detail:[]}],expandable:e=>e.detail.length>1,expandLabel:"Voir le détail"},render:e=>({components:{WpDataTable:D},setup:()=>({args:e}),template:`
      <WpDataTable v-bind="args">
        <template #row-detail="{ row }">
          <ul style="margin:0;padding-left:16px"><li v-for="d in row.detail" :key="d">{{ d }}</li></ul>
        </template>
      </WpDataTable>`}),play:async({canvasElement:e})=>{const u=z(e),i=u.getAllByRole("button",{name:"Voir le détail"});await c(i).toHaveLength(1),await c(i[0]).toHaveAttribute("aria-expanded","false"),await c(u.queryByText("13/12 · 31 min")).toBeNull(),await S.click(i[0]),await c(i[0]).toHaveAttribute("aria-expanded","true"),await c(u.getByText("13/12 · 31 min")).toBeVisible(),await S.click(i[0]),await c(u.queryByText("13/12 · 31 min")).toBeNull()}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    columns,
    rows,
    emptyLabel: 'Aucun résultat'
  },
  render: args => ({
    components: {
      WpDataTable
    },
    setup: () => ({
      args
    }),
    template: \`
      <WpDataTable v-bind="args">
        <template #cell-actions>
          <button type="button">Modifier</button>
        </template>
      </WpDataTable>\`
  })
}`,...L.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    columns,
    rows,
    surface: false,
    emptyLabel: 'Aucun résultat'
  }
}`,...b.parameters?.docs?.source},description:{story:"Quand le tableau partage déjà une carte : une carte dans une carte se voit.",...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    columns,
    rows: [],
    emptyLabel: 'Aucun club ne correspond à cette recherche.'
  }
}`,...g.parameters?.docs?.source},description:{story:"Rien à montrer n'est pas la même chose qu'un tableau vide et muet.",...g.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    columns,
    rows: [],
    loading: true,
    loadingLabel: 'Chargement…'
  }
}`,...k.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    columns: [{
      key: 'name',
      label: 'Nom',
      grow: true
    }, {
      key: 'flights',
      label: 'Vols',
      numeric: true
    }],
    rows: [{
      id: '1',
      name: 'AÉRO DRONE',
      flights: 3,
      detail: ['12/12 · 24 min', '13/12 · 31 min', '13/12 · 9 min']
    }, {
      id: '2',
      name: 'AIRLAB',
      flights: 1,
      detail: []
    }],
    expandable: (row: Record<string, unknown>) => (row.detail as string[]).length > 1,
    expandLabel: 'Voir le détail'
  },
  render: args => ({
    components: {
      WpDataTable
    },
    setup: () => ({
      args
    }),
    template: \`
      <WpDataTable v-bind="args">
        <template #row-detail="{ row }">
          <ul style="margin:0;padding-left:16px"><li v-for="d in row.detail" :key="d">{{ d }}</li></ul>
        </template>
      </WpDataTable>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const toggles = canvas.getAllByRole('button', {
      name: 'Voir le détail'
    });
    await expect(toggles).toHaveLength(1);
    await expect(toggles[0]).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByText('13/12 · 31 min')).toBeNull();
    await userEvent.click(toggles[0]!);
    await expect(toggles[0]).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByText('13/12 · 31 min')).toBeVisible();
    await userEvent.click(toggles[0]!);
    await expect(canvas.queryByText('13/12 · 31 min')).toBeNull();
  }
}`,...y.parameters?.docs?.source},description:{story:"Une ligne qui résume plusieurs éléments s'ouvre sur leur détail ; le bouton n'existe que là où il y a un détail.",...y.parameters?.docs?.description}}};const te=["Standard","SansSurface","Vide","Chargement","LignesDepliables"];export{k as Chargement,y as LignesDepliables,b as SansSurface,L as Standard,g as Vide,te as __namedExportsOrder,ae as default};
