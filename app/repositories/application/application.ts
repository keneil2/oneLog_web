import type { $Fetch } from "#app"

export const ApplicationRepository= (fetch:$Fetch)=>{
    return {
      create: (data: NewApplicationPayload) => fetch("api/application", { method: "POST", body: data }),
      createSamplingSetting:(data:Sampling)=> fetch("api/sampling",{method:"POST",body:data})
    }
}
