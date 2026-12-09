/**
 * Sets the document language from the saved locale, or the browser language on
 * a first visit, before the client app hydrates.
 */
export const localeInitScript = `(function(){try{var m=document.cookie.match(/(?:^|; )openseo_locale=([^;]*)/);var v=m&&decodeURIComponent(m[1]);if(v!=="en"&&v!=="zh-CN"){var n=(navigator.languages&&navigator.languages[0])||navigator.language||"en";v=/^zh/i.test(n)?"zh-CN":"en";}document.documentElement.lang=v;}catch(e){}})();`;
