export interface gameUser{
    username:string;
    moniker:string;
    photoPath:string;
    enlisted:string;
    location:string;
    orgName:string;
    orgPhotoPath:string;
    position:string;
}
export interface Users{
    id:number;
    username:string;
    nickname:string;
    email:string;
    role:string;
    status:number;
    createTime:string;
    updateTime:string;
    contribute:number;
    count:number;
    victory:number;
}
export interface VictoryCount{
    id:number;
    username:string;
    nickname:string;
    victory:number;
}
export interface ContributeCount{
    id:number;
    username:string;
    nickname:string;
    contribute:number;
}
