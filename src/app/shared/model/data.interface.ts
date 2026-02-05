
export interface Iproducts{
    pName: string;
    pId: string;
    pStatus: any;
    canReturn: number;
}
export enum productstatus
{
    InProgress='In Progress',
    Dispathched='Dispathched',
    Delivered='Delivered'
}


 