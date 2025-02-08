'use server'

import prisma from "@/prisma/client";


export async function markTeeDelivery(id,volunteerCode){
    try{
        await prisma.tee_Order.update({
            where: { id: id },
            data: { delivered: true, deliveredAt: new Date(),  deliveredBy: volunteerCode },
        });
        return {"status":true,"message":"Tee Marked as Delivered !"}
    }catch(error){
        console.log(error);
        return {"status":false,"message":"Unable to Mark Tee as Delivered !"}
    }

}