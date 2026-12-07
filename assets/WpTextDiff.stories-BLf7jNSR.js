import{d as ue,l as fe,m as pe,H as me,e as g,t as _,g as Q,F as k,k as D,n as $,h as ee,j as V,D as he,o as x,f as q,v as te,q as C}from"./iframe-CeHrJ8pI.js";import{_ as ge}from"./_plugin-vue_export-helper-DlAUqK2U.js";import"./preload-helper-PPVm8Dsz.js";class xe{diff(e,a,n={}){let s;typeof n=="function"?(s=n,n={}):"callback"in n&&(s=n.callback);const d=this.castInput(e,n),l=this.castInput(a,n),o=this.removeEmpty(this.tokenize(d,n)),r=this.removeEmpty(this.tokenize(l,n));return this.diffWithOptionsObj(o,r,n,s)}diffWithOptionsObj(e,a,n,s){var d;const l=c=>{if(c=this.postProcess(c,n),s){setTimeout(function(){s(c)},0);return}else return c},o=a.length,r=e.length;let u=1,i=o+r;n.maxEditLength!=null&&(i=Math.min(i,n.maxEditLength));const v=(d=n.timeout)!==null&&d!==void 0?d:1/0,y=Date.now()+v,w=[{oldPos:-1,lastComponent:void 0}];let b=this.extractCommon(w[0],a,e,0,n);if(w[0].oldPos+1>=r&&b+1>=o)return l(this.buildValues(w[0].lastComponent,a,e));let B=-1/0,S=1/0;const H=()=>{for(let c=Math.max(B,-u);c<=Math.min(S,u);c+=2){let p;const f=w[c-1],h=w[c+1];f&&(w[c-1]=void 0);let E=!1;if(h){const L=h.oldPos-c;E=h&&0<=L&&L<o}const T=f&&f.oldPos+1<r;if(!E&&!T){w[c]=void 0;continue}if(!T||E&&f.oldPos<h.oldPos?p=this.addToPath(h,!0,!1,0,n):p=this.addToPath(f,!1,!0,1,n),b=this.extractCommon(p,a,e,c,n),p.oldPos+1>=r&&b+1>=o)return l(this.buildValues(p.lastComponent,a,e))||!0;w[c]=p,p.oldPos+1>=r&&(S=Math.min(S,c-1)),b+1>=o&&(B=Math.max(B,c+1))}u++};if(s)(function c(){setTimeout(function(){if(u>i||Date.now()>y)return s(void 0);H()||c()},0)})();else for(;u<=i&&Date.now()<=y;){const c=H();if(c)return c}}addToPath(e,a,n,s,d){const l=e.lastComponent;return l&&!d.oneChangePerToken&&l.added===a&&l.removed===n?{oldPos:e.oldPos+s,lastComponent:{count:l.count+1,added:a,removed:n,previousComponent:l.previousComponent}}:{oldPos:e.oldPos+s,lastComponent:{count:1,added:a,removed:n,previousComponent:l}}}extractCommon(e,a,n,s,d){const l=a.length,o=n.length;let r=e.oldPos,u=r-s,i=0;for(;u+1<l&&r+1<o&&this.equals(n[r+1],a[u+1],d);)u++,r++,i++,d.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return i&&!d.oneChangePerToken&&(e.lastComponent={count:i,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=r,u}equals(e,a,n){return n.comparator?n.comparator(e,a):e===a||!!n.ignoreCase&&e.toLowerCase()===a.toLowerCase()}removeEmpty(e){const a=[];for(let n=0;n<e.length;n++)e[n]&&a.push(e[n]);return a}castInput(e,a){return e}tokenize(e,a){return Array.from(e)}join(e){return e.join("")}postProcess(e,a){return e}get useLongestToken(){return!1}buildValues(e,a,n){const s=[];let d;for(;e;)s.push(e),d=e.previousComponent,delete e.previousComponent,e=d;s.reverse();const l=s.length;let o=0,r=0,u=0;for(;o<l;o++){const i=s[o];if(i.removed)i.value=this.join(n.slice(u,u+i.count)),u+=i.count;else{if(!i.added&&this.useLongestToken){let v=a.slice(r,r+i.count);v=v.map(function(y,w){const b=n[u+w];return b.length>y.length?b:y}),i.value=this.join(v)}else i.value=this.join(a.slice(r,r+i.count));r+=i.count,i.added||(u+=i.count)}}return s}}const ae="a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";class ve extends xe{tokenize(e){const a=new RegExp(`(\\r?\\n)|[${ae}]+|[^\\S\\n\\r]+|[^${ae}]`,"ug");return e.match(a)||[]}}const ye=new ve;function we(t,e,a){return ye.diff(t,e,a)}function oe(t){return t.replace(/\r\n?/g,`
`).split(/\n[ \t]*\n+/).map(e=>e.trim()).filter(e=>e.length>0)}const ce=/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;function re(t){return t.match(ce)?.length??0}function be(t,e){const a=we(t,e).map(o=>({kind:o.added?"added":o.removed?"removed":"same",text:o.value}));for(let o=1;o<a.length-1;o++){const r=a[o];r.kind==="same"&&/^\s+$/.test(r.text)&&a[o-1].kind!=="same"&&a[o+1].kind!=="same"&&(a.splice(o,1,{kind:"removed",text:r.text},{kind:"added",text:r.text}),o++)}const n=[];let s="",d="";const l=()=>{s&&n.push({kind:"removed",text:s}),d&&n.push({kind:"added",text:d}),s="",d=""};for(const o of a)if(o.kind==="removed")s+=o.text;else if(o.kind==="added")d+=o.text;else{l();const r=n.at(-1);r?.kind==="same"?r.text+=o.text:n.push({...o})}return l(),n}const se=t=>t.toLowerCase().match(ce)??[];function _e(t,e){const a=se(t),n=se(e);if(a.length===0&&n.length===0)return 1;const s=new Map;for(const l of a)s.set(l,(s.get(l)??0)+1);let d=0;for(const l of n){const o=s.get(l)??0;o>0&&(d++,s.set(l,o-1))}return 2*d/(a.length+n.length)}const ie=.4;function Ee(t,e){const a=t.length,n=e.length,s=Array.from({length:a+1},()=>new Array(n+1).fill(0));for(let r=a-1;r>=0;r--)for(let u=n-1;u>=0;u--)s[r][u]=t[r]===e[u]?s[r+1][u+1]+1:Math.max(s[r+1][u],s[r][u+1]);const d=[];let l=0,o=0;for(;l<a||o<n;)l<a&&o<n&&t[l]===e[o]?(d.push({before:t[l],after:e[o]}),l++,o++):o<n&&(l>=a||s[l][o+1]>=s[l+1][o])?(d.push({after:e[o]}),o++):(d.push({before:t[l]}),l++);return d}function Te(t,e){const a=t.length,n=e.length,s=t.map(u=>e.map(i=>_e(u,i))),d=Array.from({length:a+1},()=>new Array(n+1).fill(0));for(let u=a-1;u>=0;u--)for(let i=n-1;i>=0;i--){const v=s[u][i],y=v>=ie?d[u+1][i+1]+v:-1;d[u][i]=Math.max(y,d[u+1][i],d[u][i+1])}const l=[];let o=0,r=0;for(;o<a||r<n;)o<a&&r<n&&s[o][r]>=ie&&d[o][r]===d[o+1][r+1]+s[o][r]?(l.push({before:t[o],after:e[r]}),o++,r++):o<a&&(r>=n||d[o][r]===d[o+1][r])?(l.push({before:t[o]}),o++):(l.push({after:e[r]}),r++);return l}function ke(t,e){const a=Ee(oe(t??""),oe(e??"")),n=[];let s=[],d=[];const l=()=>{n.push(...Te(s,d)),s=[],d=[]};for(const i of a)i.before!==void 0&&i.after!==void 0?(l(),n.push(i)):i.before!==void 0?s.push(i.before):d.push(i.after);l();let o=0,r=0;const u=n.map(i=>{const v=i.before??null,y=i.after??null;if(v!==null&&y!==null&&v===y)return{status:"unchanged",before:v,after:y};const w=v!==null&&y!==null?be(v,y):v!==null?[{kind:"removed",text:v}]:[{kind:"added",text:y}];for(const b of w)b.kind==="added"?o+=re(b.text):b.kind==="removed"&&(r+=re(b.text));return{status:"changed",before:v,after:y,parts:w}});return{paragraphs:u,addedWords:o,removedWords:r,identical:u.every(i=>i.status==="unchanged")}}const Ae={key:0,class:"wp-text-diff__identical"},qe={key:1,class:"wp-text-diff__grid"},Ce=["aria-labelledby"],Ie=["id"],Ne=["aria-expanded","onClick"],Re={key:0,class:"wp-text-diff__paragraph"},Le={key:0,class:"wp-text-diff__del"},je={class:"wp-text-diff__sr"},Se={key:1,class:"wp-text-diff__ins"},Pe={class:"wp-text-diff__sr"},Be={key:2,class:"wp-text-diff__list"},De=["aria-expanded","onClick"],Oe={key:0,class:"wp-text-diff__del"},He={class:"wp-text-diff__sr"},Me={key:1,class:"wp-text-diff__ins"},$e={class:"wp-text-diff__sr"},Ve=720,Z=ue({__name:"WpTextDiff",props:{before:{default:""},after:{default:""},beforeLabel:{default:"Avant"},afterLabel:{default:"Après"},layout:{default:"auto"},collapseUnchanged:{type:Boolean,default:!0},addedText:{default:"ajouté"},removedText:{default:"supprimé"},identicalText:{default:"Les deux versions sont identiques."},unchangedText:{default:"Paragraphes identiques : {n}"}},setup(t){const e=t,a=he(),n=`wp-text-diff-${a}-before`,s=`wp-text-diff-${a}-after`,d=ee(null),l=ee(0);let o=null;fe(()=>{d.value&&(l.value=d.value.getBoundingClientRect().width,!(typeof ResizeObserver>"u")&&(o=new ResizeObserver(c=>{const p=c[0];p&&(l.value=p.contentRect.width)}),o.observe(d.value)))}),pe(()=>o?.disconnect());const r=V(()=>e.layout==="split"||e.layout==="auto"&&l.value>=Ve),u=V(()=>ke(e.before,e.after)),i=ee(new Set);me(()=>[e.before,e.after],()=>{i.value=new Set});function v(c){const p=new Set(i.value);p.has(c)?p.delete(c):p.add(c),i.value=p}const y=V(()=>{const c=[],p=u.value.paragraphs;let f=0;for(;f<p.length;){const h=p[f];if(h.status==="changed"||!e.collapseUnchanged){c.push({kind:"paragraph",key:`p${f}`,paragraph:h}),f++;continue}const E=f;for(;f<p.length&&p[f].status==="unchanged";)f++;const T=`f${E}`,L=i.value.has(T);if(c.push({kind:"fold",key:T,count:f-E,open:L}),L)for(let M=E;M<f;M++)c.push({kind:"paragraph",key:`p${M}`,paragraph:p[M]})}return c}),w=c=>e.unchangedText.replace("{n}",String(c));function b(c,p){if(c.status==="unchanged")return[{kind:"same",text:c[p]}];const f=p==="before"?"added":"removed";return c.parts.filter(h=>h.kind!==f)}function B(c){return c.status==="unchanged"?[{kind:"same",text:c.after}]:c.parts}const S=c=>({gridRow:String(c+2)}),H=V(()=>({gridRow:`1 / span ${y.value.length+1}`}));return(c,p)=>(x(),g("div",{ref_key:"root",ref:d,class:$(["wp-text-diff",r.value?"wp-text-diff--split":"wp-text-diff--unified"])},[u.value.identical?(x(),g("p",Ae,_(t.identicalText),1)):Q("",!0),r.value?(x(),g("div",qe,[(x(),g(k,null,D(["before","after"],f=>q("section",{key:f,class:$(["wp-text-diff__column",`wp-text-diff__column--${f}`]),style:te(H.value),"aria-labelledby":f==="before"?n:s},[q("div",{id:f==="before"?n:s,class:"wp-text-diff__heading"},_(f==="before"?t.beforeLabel:t.afterLabel),9,Ie),(x(!0),g(k,null,D(y.value,(h,E)=>(x(),g(k,{key:h.key},[h.kind==="fold"?(x(),g("div",{key:0,class:"wp-text-diff__fold-cell",style:te(S(E))},[f==="before"?(x(),g("button",{key:0,type:"button",class:"wp-text-diff__fold","aria-expanded":h.open,onClick:T=>v(h.key)},[p[0]||(p[0]=q("span",{class:"wp-text-diff__chevron","aria-hidden":"true"},null,-1)),C(" "+_(w(h.count)),1)],8,Ne)):Q("",!0)],4)):(x(),g("div",{key:1,class:$(["wp-text-diff__cell",{"wp-text-diff__cell--changed":h.paragraph.status==="changed"&&h.paragraph[f]!==null,"wp-text-diff__cell--empty":h.paragraph[f]===null}]),style:te(S(E))},[h.paragraph[f]!==null?(x(),g("p",Re,[(x(!0),g(k,null,D(b(h.paragraph,f),(T,L)=>(x(),g(k,{key:L},[T.kind==="removed"?(x(),g("del",Le,[q("span",je,_(t.removedText)+" : ",1),C(_(T.text),1)])):T.kind==="added"?(x(),g("ins",Se,[q("span",Pe,_(t.addedText)+" : ",1),C(_(T.text),1)])):(x(),g(k,{key:2},[C(_(T.text),1)],64))],64))),128))])):Q("",!0)],6))],64))),128))],14,Ce)),64))])):(x(),g("div",Be,[(x(!0),g(k,null,D(y.value,f=>(x(),g(k,{key:f.key},[f.kind==="fold"?(x(),g("button",{key:0,type:"button",class:"wp-text-diff__fold","aria-expanded":f.open,onClick:h=>v(f.key)},[p[1]||(p[1]=q("span",{class:"wp-text-diff__chevron","aria-hidden":"true"},null,-1)),C(" "+_(w(f.count)),1)],8,De)):(x(),g("p",{key:1,class:$(["wp-text-diff__paragraph wp-text-diff__cell",{"wp-text-diff__cell--changed":f.paragraph.status==="changed"}])},[(x(!0),g(k,null,D(B(f.paragraph),(h,E)=>(x(),g(k,{key:E},[h.kind==="removed"?(x(),g("del",Oe,[q("span",He,_(t.removedText)+" : ",1),C(_(h.text),1)])):h.kind==="added"?(x(),g("ins",Me,[q("span",$e,_(t.addedText)+" : ",1),C(_(h.text),1)])):(x(),g(k,{key:2},[C(_(h.text),1)],64))],64))),128))],2))],64))),128))]))],2))}}),ne=ge(Z,[["__scopeId","data-v-3c78130f"]]);Z.__docgenInfo=Object.assign({displayName:Z.name??Z.__name},{exportName:"default",displayName:"WpTextDiff",description:"",tags:{},props:[{name:"before",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"after",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"''"}},{name:"beforeLabel",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Avant'"}},{name:"afterLabel",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Après'"}},{name:"layout",required:!1,type:{name:"union",elements:[{name:'"auto"'},{name:'"split"'},{name:'"unified"'}]},defaultValue:{func:!1,value:"'auto'"}},{name:"collapseUnchanged",description:"Fold runs of unchanged paragraphs into a row that expands on click.",required:!1,type:{name:"boolean"},defaultValue:{func:!1,value:"true"}},{name:"addedText",description:"Visually hidden prefix of an addition, for screen readers.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'ajouté'"}},{name:"removedText",description:"Visually hidden prefix of a removal, for screen readers.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'supprimé'"}},{name:"identicalText",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Les deux versions sont identiques.'"}},{name:"unchangedText",description:"Label of a folded row; `{n}` is replaced by the number of paragraphs.",required:!1,type:{name:"string"},defaultValue:{func:!1,value:"'Paragraphes identiques : {n}'"}}],sourceFiles:["/home/runner/work/waypoint360-ui/waypoint360-ui/src/components/WpTextDiff/WpTextDiff.vue"]});const{expect:m,userEvent:le,within:j}=__STORYBOOK_MODULE_TEST__,I="L’opération consiste en des prises de vue d’une parcelle agricole fictive, en vue directe, à une hauteur maximale de 120 mètres.",N="Le télépilote vérifie avant chaque vol que la zone d’évolution est dégagée, que la zone tampon de 50 mètres est balisée par des cônes et que les tiers présents ont été informés du déroulement de la mission. En cas de vent moyen supérieur à 10 m/s ou de rafales supérieures à 15 m/s mesurées sur site, le vol est reporté sans délai et l’exploitant consigne la décision dans le journal.",J="En cas de perte de liaison, l’aéronef exécute un retour automatique au point de décollage à une hauteur de 60 mètres.",de="La maintenance suit le programme du constructeur ; chaque intervention est tracée dans le carnet de l’aéronef.",P="Chaque télépilote justifie d’une formation pratique de l’exploitant et d’un entraînement récent sur le modèle utilisé.",O=[I,N,J].join(`

`),ze={title:"Components/WpTextDiff",component:ne,tags:["autodocs"],args:{before:O,after:O.replace("vérifie","contrôle"),beforeLabel:"Avant",afterLabel:"Après",layout:"auto",collapseUnchanged:!0},argTypes:{layout:{control:"inline-radio",options:["auto","split","unified"]}},parameters:{a11y:{test:"error"},docs:{description:{component:'Word-by-word comparison of two versions of a prose text (SORA, MANEX paragraphs), as GitHub’s rich diff shows prose. Two columns from 720px of component width, one column below. Removed words in `<del>` (struck through, red), added words in `<ins>` (underlined, green), each preceded by a visually hidden "supprimé : " / "ajouté : ". Runs of unchanged paragraphs fold into a button. Relies on `diff` (jsdiff), the only runtime dependency of the design system: load the component lazily where it is used.'}}},render:t=>({components:{WpTextDiff:ne},setup:()=>({args:t}),template:'<div style="width: 960px; max-width: none"><WpTextDiff v-bind="args" /></div>'})},R=(t,e)=>j(t).getByRole("region",{name:e}),A=(t,e)=>[...t.querySelectorAll(e)].map(a=>a.textContent?.replace(/\u00a0/g," ")),W={play:async({canvasElement:t})=>{const e=R(t,"Avant"),a=R(t,"Après");await m(A(e,"del")).toEqual(["supprimé : vérifie"]),await m(A(e,"ins")).toEqual([]),await m(A(a,"ins")).toEqual(["ajouté : contrôle"]),await m(A(a,"del")).toEqual([]);const n=j(t).getAllByRole("button",{name:"Paragraphes identiques : 1"});await m(n).toHaveLength(2);for(const s of n)await m(s).toHaveAttribute("aria-expanded","false");await m(t).not.toHaveTextContent("perte de liaison")}},G={args:{before:[I,N].join(`

`),after:[I,N,P].join(`

`),collapseUnchanged:!1},play:async({canvasElement:t})=>{const e=R(t,"Avant"),a=R(t,"Après");await m(A(a,"ins")).toEqual([`ajouté : ${P}`]),await m(A(e,"del")).toEqual([]),await m(e.querySelectorAll(".wp-text-diff__cell--empty")).toHaveLength(1)}},F={args:{before:"",after:[I,N].join(`

`)},play:async({canvasElement:t})=>{await m(t.querySelectorAll("del")).toHaveLength(0),await m(A(R(t,"Après"),"ins")).toEqual([`ajouté : ${I}`,`ajouté : ${N}`])}},z={args:{before:O,after:`
${O}
`},play:async({canvasElement:t})=>{await m(j(t).getByText("Les deux versions sont identiques.")).toBeVisible(),await m(t.querySelectorAll("del, ins")).toHaveLength(0),await m(j(t).getByRole("button",{name:"Paragraphes identiques : 3"})).toBeVisible()}},U={args:{layout:"unified",after:O.replace("vérifie","contrôle").replace("50 mètres","30 mètres"),collapseUnchanged:!1},play:async({canvasElement:t})=>{await m(j(t).queryByRole("region")).toBeNull();const e=[...t.querySelectorAll("del, ins")].map(a=>`${a.tagName.toLowerCase()}:${a.textContent?.replace(/\u00a0/g," ")}`);await m(e).toEqual(["del:supprimé : vérifie","ins:ajouté : contrôle","del:supprimé : 50","ins:ajouté : 30"]),await m(getComputedStyle(t.querySelector("del")).textDecorationLine).toBe("line-through"),await m(getComputedStyle(t.querySelector("ins")).textDecorationLine).toBe("underline")}},Y={render:t=>({components:{WpTextDiff:ne},setup:()=>({args:t}),template:'<div style="width: 400px"><WpTextDiff v-bind="args" /></div>'}),play:async({canvasElement:t})=>{await m(t.querySelector(".wp-text-diff--unified")).not.toBeNull(),await m(j(t).queryByRole("region")).toBeNull(),await m(A(t,"del")).toEqual(["supprimé : vérifie"])}},K={args:{before:[I,N,J,de,P].join(`

`),after:[I.replace("120","100"),N,J,de,P.replace("récent","de moins de 90 jours")].join(`

`)},play:async({canvasElement:t})=>{const e=j(t).getByRole("button",{name:"Paragraphes identiques : 3"});await m(e).toHaveAttribute("aria-expanded","false"),await m(t).not.toHaveTextContent("carnet de l’aéronef"),await le.click(e),await m(e).toHaveAttribute("aria-expanded","true"),await m(R(t,"Avant")).toHaveTextContent("carnet de l’aéronef"),await m(R(t,"Après")).toHaveTextContent("carnet de l’aéronef"),await le.click(e),await m(t).not.toHaveTextContent("carnet de l’aéronef")}},X={args:{after:[I,N.replace("vérifie","contrôle"),J,P].join(`

`)},parameters:{backgrounds:{default:"dark"}},decorators:[()=>({template:'<div data-theme="dark" style="background: var(--wp-color-dark-bg); padding: 16px; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>'})],play:async({canvasElement:t})=>{await m(A(R(t,"Après"),"ins")).toEqual(["ajouté : contrôle",`ajouté : ${P}`])}};W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const before = region(canvasElement, 'Avant');
    const after = region(canvasElement, 'Après');
    // Only the changed word is highlighted, each on its own side, announced by its hidden prefix.
    await expect(changes(before, 'del')).toEqual(['supprimé : vérifie']);
    await expect(changes(before, 'ins')).toEqual([]);
    await expect(changes(after, 'ins')).toEqual(['ajouté : contrôle']);
    await expect(changes(after, 'del')).toEqual([]);
    // The unchanged paragraphs around are folded.
    const folds = within(canvasElement).getAllByRole('button', {
      name: 'Paragraphes identiques : 1'
    });
    await expect(folds).toHaveLength(2);
    for (const b of folds) await expect(b).toHaveAttribute('aria-expanded', 'false');
    await expect(canvasElement).not.toHaveTextContent('perte de liaison');
  }
}`,...W.parameters?.docs?.source}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    before: [INTRO, MITIGATION].join('\\n\\n'),
    after: [INTRO, MITIGATION, TRAINING].join('\\n\\n'),
    collapseUnchanged: false
  },
  play: async ({
    canvasElement
  }) => {
    const before = region(canvasElement, 'Avant');
    const after = region(canvasElement, 'Après');
    await expect(changes(after, 'ins')).toEqual([\`ajouté : \${TRAINING}\`]);
    await expect(changes(before, 'del')).toEqual([]);
    // The old side keeps an empty cell in front of the new paragraph.
    await expect(before.querySelectorAll('.wp-text-diff__cell--empty')).toHaveLength(1);
  }
}`,...G.parameters?.docs?.source}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    before: '',
    after: [INTRO, MITIGATION].join('\\n\\n')
  },
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelectorAll('del')).toHaveLength(0);
    await expect(changes(region(canvasElement, 'Après'), 'ins')).toEqual([\`ajouté : \${INTRO}\`, \`ajouté : \${MITIGATION}\`]);
  }
}`,...F.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    before: BEFORE,
    after: \`\\n\${BEFORE}\\n\`
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText('Les deux versions sont identiques.')).toBeVisible();
    await expect(canvasElement.querySelectorAll('del, ins')).toHaveLength(0);
    await expect(within(canvasElement).getByRole('button', {
      name: 'Paragraphes identiques : 3'
    })).toBeVisible();
  }
}`,...z.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    layout: 'unified',
    after: BEFORE.replace('vérifie', 'contrôle').replace('50 mètres', '30 mètres'),
    collapseUnchanged: false
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByRole('region')).toBeNull();
    // Reading order: each removal right before its replacement.
    const marks = [...canvasElement.querySelectorAll('del, ins')].map(n => \`\${n.tagName.toLowerCase()}:\${n.textContent?.replace(/\\u00a0/g, " ")}\`);
    await expect(marks).toEqual(['del:supprimé : vérifie', 'ins:ajouté : contrôle', 'del:supprimé : 50', 'ins:ajouté : 30']);
    // Colour is not the only cue: struck through and underlined.
    await expect(getComputedStyle(canvasElement.querySelector('del')!).textDecorationLine).toBe('line-through');
    await expect(getComputedStyle(canvasElement.querySelector('ins')!).textDecorationLine).toBe('underline');
  }
}`,...U.parameters?.docs?.source}}};Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: args => ({
    components: {
      WpTextDiff
    },
    setup: () => ({
      args
    }),
    template: '<div style="width: 400px"><WpTextDiff v-bind="args" /></div>'
  }),
  play: async ({
    canvasElement
  }) => {
    await expect(canvasElement.querySelector('.wp-text-diff--unified')).not.toBeNull();
    await expect(within(canvasElement).queryByRole('region')).toBeNull();
    await expect(changes(canvasElement, 'del')).toEqual(['supprimé : vérifie']);
  }
}`,...Y.parameters?.docs?.source}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    before: [INTRO, MITIGATION, EMERGENCY, MAINTENANCE, TRAINING].join('\\n\\n'),
    after: [INTRO.replace('120', '100'), MITIGATION, EMERGENCY, MAINTENANCE, TRAINING.replace('récent', 'de moins de 90 jours')].join('\\n\\n')
  },
  play: async ({
    canvasElement
  }) => {
    const fold = within(canvasElement).getByRole('button', {
      name: 'Paragraphes identiques : 3'
    });
    await expect(fold).toHaveAttribute('aria-expanded', 'false');
    await expect(canvasElement).not.toHaveTextContent('carnet de l’aéronef');
    await userEvent.click(fold);
    await expect(fold).toHaveAttribute('aria-expanded', 'true');
    // Expanded on both sides, in front of each other.
    await expect(region(canvasElement, 'Avant')).toHaveTextContent('carnet de l’aéronef');
    await expect(region(canvasElement, 'Après')).toHaveTextContent('carnet de l’aéronef');
    await userEvent.click(fold);
    await expect(canvasElement).not.toHaveTextContent('carnet de l’aéronef');
  }
}`,...K.parameters?.docs?.source}}};X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    after: [INTRO, MITIGATION.replace('vérifie', 'contrôle'), EMERGENCY, TRAINING].join('\\n\\n')
  },
  parameters: {
    backgrounds: {
      default: 'dark'
    }
  },
  decorators: [() => ({
    template: '<div data-theme="dark" style="background: var(--wp-color-dark-bg); padding: 16px; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>'
  })],
  play: async ({
    canvasElement
  }) => {
    await expect(changes(region(canvasElement, 'Après'), 'ins')).toEqual(['ajouté : contrôle', \`ajouté : \${TRAINING}\`]);
  }
}`,...X.parameters?.docs?.source}}};const Ue=["Default","ParagraphAdded","FirstVersion","Identical","Unified","NarrowAuto","Collapsed","Dark"];export{K as Collapsed,X as Dark,W as Default,F as FirstVersion,z as Identical,Y as NarrowAuto,G as ParagraphAdded,U as Unified,Ue as __namedExportsOrder,ze as default};
