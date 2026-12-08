export type LiveDrawStage='waiting_picker'|'picker_selected'|'waiting_spin'|'revealed'|'picker_disconnected'|'spin_timeout'|'selecting_replacement';
export interface DrawIdentity{memberCode:string;displayName:string}
export interface LiveDrawSnapshot{connection:'unavailable'|'connecting'|'connected';stage:LiveDrawStage;picker:DrawIdentity|null;winner:DrawIdentity|null;isCurrentMemberPicker:boolean}
export interface LiveDrawActionResult{ok:boolean;message:string}
export interface ILiveDrawService{getSnapshot():Promise<LiveDrawSnapshot>;subscribe(listener:(snapshot:LiveDrawSnapshot)=>void):()=>void;setOnline(isOnline:boolean):Promise<LiveDrawActionResult>;spin():Promise<LiveDrawActionResult>}
