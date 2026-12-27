export const MAX_PERSONAL_FILES=20;
export const MAX_PERSONAL_FOLDERS=8;
export const MAX_PERSONAL_FILE_TITLE=60;
export const MAX_PERSONAL_FOLDER_TITLE=32;
export const MAX_PERSONAL_FILE_BODY=4000;
const PREFIX='computer-personal-files-state:';
export type PersonalFolder={id:string;name:string};
export type PersonalFile={id:string;folderId:string;title:string;body:string;updatedAt:number};
export type PersonalWorkspace={folders:PersonalFolder[];files:PersonalFile[]};
const ID_RE=/^[a-zA-Z0-9_-]{1,100}$/;
const DEFAULT_WORKSPACE:PersonalWorkspace={folders:[{id:'personal',name:'Personal'}],files:[]};
function validWorkspace(value:unknown):value is PersonalWorkspace {
 if(!value||typeof value!=='object')return false;
 const candidate=value as PersonalWorkspace;
 if(!Array.isArray(candidate.folders)||!Array.isArray(candidate.files)
  ||candidate.folders.length<1||candidate.folders.length>MAX_PERSONAL_FOLDERS
  ||candidate.files.length>MAX_PERSONAL_FILES)return false;
 if(!candidate.folders.every(folder=>folder&&typeof folder.id==='string'&&ID_RE.test(folder.id)
  &&typeof folder.name==='string'&&!!folder.name.trim()&&folder.name.length<=MAX_PERSONAL_FOLDER_TITLE))return false;
 if(new Set(candidate.folders.map(folder=>folder.id)).size!==candidate.folders.length)return false;
 const folderIds=new Set(candidate.folders.map(folder=>folder.id));
 if(!folderIds.has('personal'))return false;
 if(!candidate.files.every(file=>file&&typeof file.id==='string'&&ID_RE.test(file.id)
  &&typeof file.folderId==='string'&&folderIds.has(file.folderId)
  &&typeof file.title==='string'&&!!file.title.trim()&&file.title.length<=MAX_PERSONAL_FILE_TITLE
  &&typeof file.body==='string'&&file.body.length<=MAX_PERSONAL_FILE_BODY
  &&typeof file.updatedAt==='number'&&Number.isFinite(file.updatedAt)))return false;
 return new Set(candidate.files.map(file=>file.id)).size===candidate.files.length;
}
export function getPersonalWorkspace(flags:string[]):PersonalWorkspace {
 for(let i=flags.length-1;i>=0;i--){
  const flag=flags[i];if(!flag.startsWith(PREFIX))continue;
  try{const parsed:unknown=JSON.parse(decodeURIComponent(flag.slice(PREFIX.length)));
   if(validWorkspace(parsed))return {folders:parsed.folders.map(folder=>({...folder})),files:parsed.files.map(file=>({...file}))};
  }catch{/* malformed local data falls back to a clean workspace */}
  return {folders:DEFAULT_WORKSPACE.folders.map(folder=>({...folder})),files:[]};
 }
 return {folders:DEFAULT_WORKSPACE.folders.map(folder=>({...folder})),files:[]};
}
export function savePersonalWorkspace(flags:string[],workspace:PersonalWorkspace):{flags:string[];saved:boolean}{
 if(!validWorkspace(workspace))return {flags,saved:false};
 const next=flags.filter(flag=>!flag.startsWith(PREFIX));
 next.push(PREFIX+encodeURIComponent(JSON.stringify(workspace)));
 return {flags:next,saved:true};
}
export function createPersonalFileId(now=Date.now()):string {
 return 'personal-file-'+Math.max(0,Math.floor(now)).toString(36)+'-'+Math.random().toString(36).slice(2,8);
}
export function createPersonalFolderId(now=Date.now()):string {
 return 'personal-folder-'+Math.max(0,Math.floor(now)).toString(36)+'-'+Math.random().toString(36).slice(2,8);
}
