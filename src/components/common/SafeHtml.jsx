import DOMPurify from 'dompurify'
export default function SafeHtml({html,className}){
  return <div className={className} dangerouslySetInnerHTML={{__html:DOMPurify.sanitize(html||'',{USE_PROFILES:{html:true},FORBID_TAGS:['style','form','input'],FORBID_ATTR:['style']})}}/>
}
