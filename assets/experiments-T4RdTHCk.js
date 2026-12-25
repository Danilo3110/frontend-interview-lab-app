import{n as e}from"./rolldown-runtime-WkwZ5CU-.js";import{r as t,t as n}from"./react-runtime-96l_9qAw.js";import{l as r,o as i}from"./index-BGUy_0wd.js";var a=e(t(),1),o=n();function s({value:e}){let[t,n]=(0,a.useState)(!0),s=i(),c=r();async function l(){try{await navigator.clipboard.writeText(e),c(`code.copied`)}catch{c(`code.failed`)}}return(0,o.jsxs)(`div`,{className:`snippet`,children:[(0,o.jsxs)(`div`,{className:`code-tools`,children:[(0,o.jsxs)(`button`,{onClick:()=>n(!t),"aria-pressed":t,children:[t?`✓ `:``,s(`code.wrap`)]}),(0,o.jsx)(`button`,{onClick:l,children:s(`code.copy`)})]}),(0,o.jsx)(`pre`,{tabIndex:t?-1:0,className:t?`wrap-lines`:``,children:(0,o.jsx)(`code`,{children:e})})]})}function c({demo:e}){let t=i(),[n,r]=(0,a.useState)(0),[c,l]=(0,a.useState)(0),[u,d]=(0,a.useState)(``),[f,p]=(0,a.useState)(!1),m=e.id.startsWith(`ai`),h=e.variants[n],g=c===h.steps.length;return(0,o.jsxs)(`div`,{className:`experiment`,children:[(0,o.jsx)(`div`,{className:`eyebrow`,children:t(e.title)}),m&&(0,o.jsxs)(`div`,{className:`accept`,children:[(0,o.jsx)(`p`,{children:t(e.id===`ai01`?`demo.race`:`demo.size`)}),(0,o.jsxs)(`label`,{children:[t(`demo.accept`),(0,o.jsx)(`textarea`,{maxLength:1e3,value:u,onChange:e=>d(e.target.value)})]}),!f&&(0,o.jsxs)(`button`,{className:`btn primary`,disabled:!u.trim(),onClick:()=>p(!0),children:[t(`demo.open`),` →`]})]}),(!m||f)&&(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`p`,{className:`challenge`,children:t(e.prompt)}),(0,o.jsx)(s,{value:e.code.replace(`$`,h.input)}),(0,o.jsx)(`div`,{className:`switches`,role:`group`,"aria-label":t(`demo.input`),children:e.variants.map((e,t)=>(0,o.jsx)(`button`,{"aria-pressed":n===t,onClick:()=>{r(t),l(0),m||d(``)},children:e.label},e.label))}),!m&&(0,o.jsx)(`input`,{"aria-label":t(`demo.try`),placeholder:t(`demo.try`),value:u,onChange:e=>d(e.target.value),maxLength:400}),(0,o.jsxs)(`div`,{className:`outcome`,"aria-live":`polite`,children:[!c&&!m&&(0,o.jsx)(`small`,{children:t(`demo.hint`)}),c>0&&(e.id===`sql02`?(0,o.jsxs)(`table`,{children:[(0,o.jsx)(`thead`,{children:(0,o.jsxs)(`tr`,{children:[(0,o.jsx)(`th`,{children:`id`}),(0,o.jsx)(`th`,{children:`order_id`})]})}),(0,o.jsx)(`tbody`,{children:h.steps.slice(0,c).map(e=>(0,o.jsx)(`tr`,{children:e.split(`,`).map((e,t)=>(0,o.jsx)(`td`,{children:e},t))},e))})]}):(0,o.jsx)(`div`,{className:`trace`,children:h.steps.slice(0,c).map((e,t)=>(0,o.jsx)(`span`,{children:e},t))})),g&&(0,o.jsx)(`p`,{children:t(h.why)})]}),(0,o.jsxs)(`button`,{className:`btn sm `+(g?``:`primary`),onClick:()=>{g&&!m&&d(``),l(g?0:c+1)},children:[t(g?`demo.reset`:m?`demo.test`:c?`demo.step`:`demo.reveal`),` `,!g&&h.steps.length>1&&` · `+(c+1)+`/`+h.steps.length]}),g&&(0,o.jsxs)(`div`,{className:`extension`,children:[(0,o.jsx)(`strong`,{children:t(`demo.follow`)}),(0,o.jsx)(`p`,{children:t(e.follow)}),(0,o.jsxs)(`details`,{children:[(0,o.jsx)(`summary`,{children:t(`demo.answer`)}),t(e.answer)]})]})]})]})}var l=[{id:`ts01`,code:`const data: unknown = { price: $ };
const item = data as { price: number };
item.price.toFixed(2)`,title:`demo.ts01.title`,prompt:`demo.ts01.prompt`,follow:`demo.ts01.follow`,answer:`demo.ts01.answer`,variants:[{label:`12`,input:`12`,steps:[`"12.00"`],why:`demo.ts01.0`},{label:`"12"`,input:`"12"`,steps:[`TypeError`],why:`demo.ts01.1`},{label:`null`,input:`null`,steps:[`TypeError`],why:`demo.ts01.2`}]},{id:`ts05`,code:`function display(user: { name?: string }) {
  return user.name ?? "Guest"
}
display($)`,title:`demo.ts05.title`,prompt:`demo.ts05.prompt`,follow:`demo.ts05.follow`,answer:`demo.ts05.answer`,variants:[{label:`{}`,input:`{}`,steps:[`"Guest"`],why:`demo.ts05.0`},{label:`""`,input:`{ name: "" }`,steps:[`""`],why:`demo.ts05.1`},{label:`"Ana"`,input:`{ name: "Ana" }`,steps:[`"Ana"`],why:`demo.ts05.2`}]},{id:`ts08`,code:`function getLabel(value: unknown): string {
  return typeof value === "string"
    ? value.trim() : ""
}
getLabel($)`,title:`demo.ts08.title`,prompt:`demo.ts08.prompt`,follow:`demo.ts08.follow`,answer:`demo.ts08.answer`,variants:[{label:`" Ana "`,input:` " Ana " `,steps:[`typeof → string`,`trim() → "Ana"`],why:`demo.ts08.0`},{label:`42`,input:`42`,steps:[`typeof → number`,`""`],why:`demo.ts08.1`},{label:`null`,input:`null`,steps:[`typeof → object`,`""`],why:`demo.ts08.2`}]},{id:`ts13`,code:`function read<T, K extends keyof T>(item: T, key: K): T[K] {
  return item[key]
}
const user = { id: 4, name: "Ana" }
const result = read(user, "$")`,title:`demo.ts13.title`,prompt:`demo.ts13.prompt`,follow:`demo.ts13.follow`,answer:`demo.ts13.answer`,variants:[{label:`id`,input:`id`,steps:[`number`],why:`demo.ts13.0`},{label:`name`,input:`name`,steps:[`string`],why:`demo.ts13.1`},{label:`age`,input:`age`,steps:[`TS error`],why:`demo.ts13.2`}]},{id:`ts15`,code:`type Row = { id: number; name: string; privateNote: string }
type PublicRow = Pick<Row, "id" | "name">
const row: PublicRow = { $ }`,title:`demo.ts15.title`,prompt:`demo.ts15.prompt`,follow:`demo.ts15.follow`,answer:`demo.ts15.answer`,variants:[{label:`id, name`,input:`id: 7, name: "Ana"`,steps:[`OK`],why:`demo.ts15.0`},{label:`id`,input:`id: 7`,steps:[`TS error`],why:`demo.ts15.1`},{label:`+ privateNote`,input:`id: 7, name: "Ana", privateNote: "x"`,steps:[`TS error`],why:`demo.ts15.2`}]},{id:`ts20`,code:`type Props = { onSelect: (id: number) => void }
function Row({ onSelect }: Props) {
  return <button onClick={$}>Select</button>
}`,title:`demo.ts20.title`,prompt:`demo.ts20.prompt`,follow:`demo.ts20.follow`,answer:`demo.ts20.answer`,variants:[{label:`callback`,input:`() => onSelect(7)`,steps:[`OK`],why:`demo.ts20.0`},{label:`string`,input:`() => onSelect("7")`,steps:[`TS error`],why:`demo.ts20.1`},{label:`onSelect(7)`,input:`onSelect(7)`,steps:[`TS error`],why:`demo.ts20.2`}]},{id:`ts24`,code:`function valid(x: unknown) {
  return typeof x === "object" && x !== null
    && "id" in x && typeof x.id === "number"
}
valid($)`,title:`demo.ts24.title`,prompt:`demo.ts24.prompt`,follow:`demo.ts24.follow`,answer:`demo.ts24.answer`,variants:[{label:`id: 0`,input:`{ id: 0 }`,steps:[`true`],why:`demo.ts24.0`},{label:`id: "7"`,input:`{ id: "7" }`,steps:[`false`],why:`demo.ts24.1`},{label:`null`,input:`null`,steps:[`false`],why:`demo.ts24.2`}]},{id:`ts28`,code:`type State = { status: "loading" } | { status: "ok"; rows: string[] }
function view(s: State) {
  if (s.status === "loading") return "Loader"
  return s.rows.length ? "Table" : "Empty"
}
view($)`,title:`demo.ts28.title`,prompt:`demo.ts28.prompt`,follow:`demo.ts28.follow`,answer:`demo.ts28.answer`,variants:[{label:`loading`,input:`{ status: "loading" }`,steps:[`Loader`],why:`demo.ts28.0`},{label:`[]`,input:`{ status: "ok", rows: [] }`,steps:[`Empty`],why:`demo.ts28.1`},{label:`["Ana"]`,input:`{ status: "ok", rows: ["Ana"] }`,steps:[`Table`],why:`demo.ts28.2`}]},{id:`js02`,code:`console.log("A")
setTimeout(() => console.log("B"), 0)
$
console.log("D")`,title:`demo.js02.title`,prompt:`demo.js02.prompt`,follow:`demo.js02.follow`,answer:`demo.js02.answer`,variants:[{label:`Promise`,input:`Promise.resolve().then(() => console.log("C"))`,steps:[`A`,`D`,`C`,`B`],why:`demo.js02.0`},{label:`setTimeout`,input:`setTimeout(() => console.log("C"), 0)`,steps:[`A`,`D`,`B`,`C`],why:`demo.js02.1`},{label:`sync`,input:`console.log("C")`,steps:[`A`,`C`,`D`,`B`],why:`demo.js02.2`}]},{id:`re01`,code:`const [n, setN] = useState(0)
function click() {
  $
}`,title:`demo.re01.title`,prompt:`demo.re01.prompt`,follow:`demo.re01.follow`,answer:`demo.re01.answer`,variants:[{label:`n + 1`,input:`setN(n + 1)
  setN(n + 1)
  setN(n + 1)`,steps:[`0 → 1`,`1 → 1`,`1 → 1`],why:`demo.re01.0`},{label:`x => x + 1`,input:`setN(x => x + 1)
  setN(x => x + 1)
  setN(x => x + 1)`,steps:[`0 → 1`,`1 → 2`,`2 → 3`],why:`demo.re01.1`},{label:`+5, +1`,input:`setN(n + 5)
  setN(x => x + 1)`,steps:[`0 → 5`,`5 → 6`],why:`demo.re01.2`}]},{id:`sql02`,code:`-- users (id): 1, 2
-- orders (id, user_id): (7,1), (8,1)
SELECT u.id, o.id AS order_id
FROM users u $ JOIN orders o
  ON u.id = o.user_id
ORDER BY u.id, o.id`,title:`demo.sql02.title`,prompt:`demo.sql02.prompt`,follow:`demo.sql02.follow`,answer:`demo.sql02.answer`,variants:[{label:`INNER`,input:`INNER`,steps:[`1,7`,`1,8`],why:`demo.sql02.0`},{label:`LEFT`,input:`LEFT`,steps:[`1,7`,`1,8`,`2,NULL`],why:`demo.sql02.1`}]},{id:`express01`,code:`const app = express()
const parser = express.json()
const save = (req, res) =>
  res.send(req.body?.name ?? "Missing")
$`,title:`demo.express01.title`,prompt:`demo.express01.prompt`,follow:`demo.express01.follow`,answer:`demo.express01.answer`,variants:[{label:`parser → route`,input:`app.use(parser)
app.post("/", save)`,steps:[`parser`,`route`,`Ana`],why:`demo.express01.0`},{label:`route → parser`,input:`app.post("/", save)
app.use(parser)`,steps:[`route`,`Missing`],why:`demo.express01.1`}]},{id:`node06`,code:`// FEATURE=false
const enabled = $
console.log(enabled)`,title:`demo.node06.title`,prompt:`demo.node06.prompt`,follow:`demo.node06.follow`,answer:`demo.node06.answer`,variants:[{label:`Boolean`,input:`Boolean(process.env.FEATURE)`,steps:[`true`],why:`demo.node06.0`},{label:`=== "true"`,input:`process.env.FEATURE === "true"`,steps:[`false`],why:`demo.node06.1`}]},{id:`ai02`,code:`- const size = config.size || 20
+ const size = config.size ?? 20
// $`,title:`demo.ai02.title`,prompt:`demo.ai02.prompt`,follow:`demo.ai02.follow`,answer:`demo.ai02.answer`,variants:[{label:`undefined → 20`,input:`size: undefined → 20`,steps:[`×`],why:`demo.ai02.0`},{label:`0 → 0`,input:`size: 0 → 0`,steps:[`✓`],why:`demo.ai02.1`},{label:`5 → 5`,input:`size: 5 → 5`,steps:[`×`],why:`demo.ai02.2`}]},{id:`ai01`,code:`+ const id = ++latest.current
  const rows = await search(query)
- setRows(rows)
+ if (id === latest.current) setRows(rows)
// $`,title:`demo.ai01.title`,prompt:`demo.ai01.prompt`,follow:`demo.ai01.follow`,answer:`demo.ai01.answer`,variants:[{label:`A`,input:`A → A`,steps:[`×`],why:`demo.ai01.0`},{label:`A,B → A,B`,input:`A,B → A,B`,steps:[`×`],why:`demo.ai01.1`},{label:`A,B → B,A`,input:`A,B → B,A`,steps:[`✓`],why:`demo.ai01.2`}]}],u=e=>l.find(t=>t.id===e);export{s as i,u as n,c as r,l as t};