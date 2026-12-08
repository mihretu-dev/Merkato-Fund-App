import { ILiveDrawService,LiveDrawSnapshot } from '@/src/services/interfaces/ILiveDrawService';
const unavailable='Live Draw is unavailable until the Main Server is connected. No live state or draw event was sent.';
class UnavailableLiveDrawService implements ILiveDrawService{
 async getSnapshot():Promise<LiveDrawSnapshot>{return{connection:'unavailable',stage:'waiting_picker',picker:null,winner:null,isCurrentMemberPicker:false}}
 subscribe(_listener:(snapshot:LiveDrawSnapshot)=>void){return ()=>{}}
 async setOnline(_isOnline:boolean){return{ok:false,message:unavailable}}
 async spin(){return{ok:false,message:unavailable}}
}
export const liveDrawService:ILiveDrawService=new UnavailableLiveDrawService();
