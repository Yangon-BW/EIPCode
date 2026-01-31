import http from '@/http/httpRequest.js'

export function getToken() {
    return http({
        url: '/auth/token',
        method: 'get'
    })
}


export function login(params={}){    
    return http({
        url: '/sys/sys-user/login/phonePwdLogin',
        method: 'post',
        data:params
    })
}