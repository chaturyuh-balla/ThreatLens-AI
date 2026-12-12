const API=import.meta.env.VITE_API_URL||'/api';
export async function api(path,{token,...options}={}){const response=await fetch(`${API}${path}`,{...options,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`} :{}),...options?.headers}});if(!response.ok){const data=await response.json().catch(()=>({}));throw new Error(data.error||'Something went wrong. Please try again.');}return response;}
export const request=async(path,opts={})=>{const r=await api(path,opts);return r.json();};
