import { pageAccess } from './page-access.js';
// Workers static-assets entrypoint; also usable by Cloudflare Pages advanced mode.
export default {
  async fetch(request,env){
    const denied=await pageAccess(request,env);
    if(denied)return denied;
    return env.ASSETS.fetch(request);
  }
};
