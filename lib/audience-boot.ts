// Server-safe (no 'use client'): imported by app/layout.tsx.
const KEY = 'lh-audience'

/**
 * Runs in <head> before first paint (see app/layout.tsx): puts the remembered choice, or a valid
 * ?audience= query, on <html data-audience> so the right server-rendered variant shows with no flash.
 */
export const AUDIENCE_BOOT_SCRIPT = `(function(){try{var d=document.documentElement;d.classList.add('js');var q=new URLSearchParams(location.search).get('audience');var a=(q==='agent'||q==='landlord')?q:localStorage.getItem('${KEY}');a=a==='agent'?'agent':'landlord';if(q==='agent'||q==='landlord'){try{localStorage.setItem('${KEY}',a)}catch(e){}}d.setAttribute('data-audience',a)}catch(e){document.documentElement.classList.add('js');document.documentElement.setAttribute('data-audience','landlord')}})()`

