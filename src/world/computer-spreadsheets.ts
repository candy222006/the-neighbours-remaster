export const MAX_SPREADSHEETS = 10;
export const MAX_SHEET_TITLE = 48;
export const MAX_CELL_INPUT = 180;
export const SHEET_COLUMNS = 8;
export const SHEET_ROWS = 12;
const PREFIX = 'computer-spreadsheets-state:';

export type Spreadsheet = { id: string; title: string; updatedAt: number; cells: Record<string,string> };
const CELL_RE = /^[A-H](?:[1-9]|1[0-2])$/;
const SHEET_ID_RE = /^[a-zA-Z0-9_-]{1,100}$/;
function validSpreadsheet(sheet: Spreadsheet): boolean {
  if (!sheet || typeof sheet !== 'object' || typeof sheet.id !== 'string' || !SHEET_ID_RE.test(sheet.id)
    || typeof sheet.title !== 'string' || !sheet.title.trim() || sheet.title.length > MAX_SHEET_TITLE
    || typeof sheet.updatedAt !== 'number' || !Number.isFinite(sheet.updatedAt)
    || !sheet.cells || typeof sheet.cells !== 'object' || Array.isArray(sheet.cells)) return false;
  const entries = Object.entries(sheet.cells);
  return entries.length <= SHEET_COLUMNS * SHEET_ROWS && entries.every(([cell,value]) =>
    CELL_RE.test(cell) && typeof value === 'string' && value.length <= MAX_CELL_INPUT);
}
function decode(flags: string[]): Spreadsheet[] | null {
  for (let i=flags.length-1;i>=0;i--) {
    const flag=flags[i];
    if (!flag.startsWith(PREFIX)) continue;
    try {
      const value=JSON.parse(decodeURIComponent(flag.slice(PREFIX.length))) as unknown;
      if (!Array.isArray(value) || value.length>MAX_SPREADSHEETS || !value.every(validSpreadsheet)
        || new Set(value.map(sheet=>sheet.id)).size!==value.length) return null;
      return value.map(sheet=>({ ...sheet, cells:{...sheet.cells} }));
    } catch { return null; }
  }
  return null;
}
export function getSpreadsheets(flags: string[]): Spreadsheet[] {
  return decode(flags) ?? [];
}
export function saveSpreadsheets(flags: string[], sheets: Spreadsheet[]): {flags:string[];saved:boolean} {
  if (!Array.isArray(sheets) || sheets.length>MAX_SPREADSHEETS || !sheets.every(validSpreadsheet)
    || new Set(sheets.map(sheet=>sheet.id)).size!==sheets.length) return {flags,saved:false};
  const next=flags.filter(flag=>!flag.startsWith(PREFIX));
  next.push(PREFIX+encodeURIComponent(JSON.stringify(sheets)));
  return {flags:next,saved:true};
}
export function createSpreadsheetId(now=Date.now()): string {
  return 'sheet-'+Math.max(0,Math.floor(now)).toString(36)+'-'+Math.random().toString(36).slice(2,8);
}
export function columnLabel(index:number):string {
  return index>=0 && index<SHEET_COLUMNS ? String.fromCharCode(65+index) : '';
}
export function getCellDisplay(sheet:Spreadsheet,cell:string):string {
  return evaluateCell(sheet,cell,new Set()).display;
}
type EvalResult={display:string;number?:number};
function cellRange(start:string,end:string):string[]|null {
  if (!CELL_RE.test(start)||!CELL_RE.test(end)) return null;
  const c1=start.charCodeAt(0)-65,c2=end.charCodeAt(0)-65;
  const r1=Number(start.slice(1)),r2=Number(end.slice(1));
  const cells:string[]=[];
  for(let r=Math.min(r1,r2);r<=Math.max(r1,r2);r++)
    for(let c=Math.min(c1,c2);c<=Math.max(c1,c2);c++) cells.push(columnLabel(c)+r);
  return cells;
}
function numeric(value:EvalResult):number {
  if(value.display.startsWith('#')) throw new Error(value.display);
  if(value.display==='' ) return 0;
  if(value.number!==undefined) return value.number;
  const n=Number(value.display);
  if(!Number.isFinite(n)) throw new Error('#VALUE!');
  return n;
}
function evaluateCell(sheet:Spreadsheet,cell:string,stack:Set<string>):EvalResult {
  if(!CELL_RE.test(cell)) return {display:'#REF!'};
  if(stack.has(cell)) return {display:'#CYCLE!'};
  const raw=sheet.cells[cell] ?? '';
  if(!raw.startsWith('=')) {
    if(raw.trim()==='') return {display:''};
    const n=Number(raw);
    return raw.trim()!=='' && Number.isFinite(n) ? {display:String(n),number:n} : {display:raw};
  }
  const next=new Set(stack); next.add(cell);
  try {
    const tokens=raw.slice(1).match(/(?:\s+|(?:\d+(?:\.\d*)?|\.\d+)|[A-Z]{1,2}[0-9]{1,2}|[A-Z]+|[()+\-*/:,])/gy) ?? [];
    const compact=tokens.filter(token=>!/^\s+$/.test(token));
    if(compact.join('')!==raw.slice(1).replace(/\s+/g,'')) return {display:'#VALUE!'};
    let pos=0;
    const peek=()=>compact[pos]??'';
    const take=()=>compact[pos++]??'';
    const readReference=():string=>{
      const ref=take();
      if(!CELL_RE.test(ref)) throw new Error('#REF!');
      return ref;
    };
    const readRange=():string[]=>{
      const first=readReference();
      if(peek()!==':') return [first];
      take();
      return cellRange(first,readReference()) ?? (()=>{throw new Error('#REF!')})();
    };
    const parsePrimary=():number=>{
      const token=take();
      if(token==='('){const value=parseExpression();if(take()!==')')throw new Error('#VALUE!');return value;}
      if(token==='+'||token==='-'){const value=parsePrimary();return token==='-'?-value:value;}
      if(/^\d/.test(token)||/^\.\d/.test(token)){const n=Number(token);if(!Number.isFinite(n))throw new Error('#VALUE!');return n;}
      if(/^[A-Z]{1,2}[0-9]{1,2}$/.test(token)) { if(!CELL_RE.test(token)) throw new Error('#REF!'); return numeric(evaluateCell(sheet,token,next)); }
      if(/^[A-Z]+$/.test(token)){
        const fn=token.toUpperCase();
        if(!['SUM','AVERAGE','MIN','MAX','COUNT'].includes(fn)) throw new Error('#NAME?');
        if(take()!=='(') throw new Error('#NAME?');
        const values:number[]=[];
        if(peek()!==')'){
          do {
            const refs=readRange();
            for(const ref of refs) values.push(numeric(evaluateCell(sheet,ref,next)));
            if(peek()!==',') break;
            take();
          } while(true);
        }
        if(take()!==')')throw new Error('#VALUE!');
        if(fn==='SUM')return values.reduce((a,b)=>a+b,0);
        if(fn==='AVERAGE')return values.length?values.reduce((a,b)=>a+b,0)/values.length:0;
        if(fn==='MIN')return values.length?Math.min(...values):0;
        if(fn==='MAX')return values.length?Math.max(...values):0;
        if(fn==='COUNT')return values.length;
        throw new Error('#NAME?');
      }
      throw new Error('#VALUE!');
    };
    const parseTerm=():number=>{
      let value=parsePrimary();
      while(peek()==='*'||peek()==='/'){
        const op=take(),right=parsePrimary();
        if(op==='/'){if(right===0)throw new Error('#DIV/0!');value/=right;}
        else value*=right;
      }
      return value;
    };
    const parseExpression=():number=>{
      let value=parseTerm();
      while(peek()==='+'||peek()==='-'){
        const op=take(),right=parseTerm();
        value=op==='+'?value+right:value-right;
      }
      return value;
    };
    const result=parseExpression();
    if(pos!==compact.length||!Number.isFinite(result)) return {display:'#VALUE!'};
    const rounded=Math.round((result+Number.EPSILON)*1e10)/1e10;
    return {display:String(rounded),number:rounded};
  } catch(error) {
    const message=error instanceof Error?error.message:'#VALUE!';
    return {display:['#REF!','#CYCLE!','#VALUE!','#DIV/0!','#NAME?'].includes(message)?message:'#VALUE!'};
  }
}
