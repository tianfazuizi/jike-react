import { request } from "@/utils"

// 获取频道列表
export function getChannelsApi() {
  return request ({
    url:'/channels',
    method:'GET',
  })
}