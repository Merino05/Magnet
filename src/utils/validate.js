import {toEnDigits} from './format'
export const rules={
  required:v=>String(v??'').trim()?'':'این فیلد الزامی است.',
  email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?'':'ایمیل معتبر نیست.',
  mobile:v=>/^09\d{9}$/.test(toEnDigits(v))?'':'شماره موبایل معتبر نیست.',
  password:v=>v?.length>=8?'':'رمز عبور حداقل ۸ کاراکتر باشد.',
}
export function validate(values,schema){
  const errors={}
  for(const [k,list] of Object.entries(schema)){const m=list.map(r=>r(values[k]??'')).find(Boolean);if(m)errors[k]=m}
  return errors
}
