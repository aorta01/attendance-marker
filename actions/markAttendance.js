"use server"
export async function markAttendance (data){
    const jdata = JSON.parse(data); // Parse QR data
        // Convert to IST (UTC+5:30)
    const now = new Date();
    const options = {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata'
    };
    const timestamp = now.toLocaleString('en-IN', options);

    const payload = {
      id: jdata.id,
      name: jdata.name,
      dept: jdata.dept,
      position: jdata.position,
      date: timestamp
    };

    const response = await fetch(process.env.SHEET_API_URL, {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json"
      }
    })

    if(response.status === 200){
      return {success: true, status:200};
    }else{
      return {success: false, status:500};
    }
} 