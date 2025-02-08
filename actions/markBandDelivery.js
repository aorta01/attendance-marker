'use server'

import prisma from "@/prisma/client"


export async function markBandDelivery(kfid,volunteerCode) {
    try{
        await prisma.participant.update({
            where: { kfid },
            data: { bandDelivered: true, bandDeliveredAt: new Date(), deliveredBy: volunteerCode }
        });
        return {"status":true,"message":"Band Marked as Delivered !"}
    }catch(error){
        console.log(error);
        return {"status":false,"message":"Unable to Mark Band as Delivered !"}
    }
}