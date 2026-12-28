export interface Env {
    storeUrl: string
    apiUrl: string
}

function readUrl(name: string, fallback: string):
string {
    const value = process.env[name]
    if (value === undefined || value === '') {
return fallback
}
return value
}


export const env: Env = {
    storeUrl: readUrl('STORE_URL',
        'http://localhost:8000'),
    apiUrl: readUrl('API_URL',
    'http://localhost:9000'),
}