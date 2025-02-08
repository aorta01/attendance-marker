'use server'

import prisma from "@/prisma/client"

export async function getDeliverables(kfid){
    try{
        const participant = await prisma.participant.findUnique({
            where: { kfid },
            include: {
                tee_orders: true,
              transactions: true
            }
        });
        // console.log(participant)
        if (!participant) {
            return ({ message: "Participant not found !", status:false});
        }
        const Transactions = participant.transactions;
        let deliverables = []
        let successfullTransaction = []
        let categories = []
        for (let i=0;i<Transactions.length;i++){
            if(Transactions[i].status === "SUCCESS"){
                successfullTransaction.push(Transactions[i])
            }
        }
        for (let i=0;i<successfullTransaction.length;i++){
            categories.push(successfullTransaction[i].category)
        }

        // console.log(successfullTransaction)
        // console.log(categories)
        if (categories.includes('P2001') && participant.bandDelivered === false){
            deliverables.push("2 Days Band");
        }
        if ( categories.includes('P2003') && participant.tee_orders[0].delivered === false){
            deliverables.push(participant.tee_orders[0])
        }
        console.log("Deliverables : ", deliverables);

        return ({deliverables,status:true});
    }catch(error){
        console.log(error)
    }
}