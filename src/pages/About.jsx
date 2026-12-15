import {Link} from 'react-router-dom'
import {ShieldTick,Card,Headphone,Refresh2,TruckFast,Call,Sms,Location,ArrowLeft} from 'iconsax-reactjs'
import shoe from '../assets/about-shoe.webp'
import runner from '../assets/about-runner.webp'
import siteService from '../services/siteService'
import useFetch from '../hooks/useFetchWithFallback'
import {useSite} from '../context/SiteSettingsContext'
import SafeHtml from '../components/common/SafeHtml'
import aboutPage from '../data/aboutPage'
const icons=[ShieldTick,Card,Headphone,Refresh2,TruckFast]
const box='mx-auto w-full max-w-[1180px] px-4 xl:px-0'
const primary='inline-flex items-center gap-2 rounded-full bg-button px-6 py-3 font-bold text-on-brand transition-colors hover:bg-brand active:translate-y-px'
const quiet='inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-fg transition-colors hover:border-brand hover:text-brand active:translate-y-px'
export default function About(){
  const {settings:s}=useSite()
  const {data:t}=useFetch(siteService.about,aboutPage)
  const contact=[[Call,s.contact.phone,`tel:${s.contact.phone}`,true],[Sms,s.contact.email,`mailto:${s.contact.email}`],[Location,s.contact.address]]
  return <>
    <section aria-labelledby="about-h" className="bg-soft">
      <div className={`${box} grid items-center gap-8 py-10 lg:min-h-[calc(100svh-12rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:py-0`}>
        <div className="space-y-5">
          <h1 id="about-h" className="text-4xl font-black leading-tight text-fg [overflow-wrap:break-word] md:text-6xl">{t.headline}</h1>
          <p className="max-w-md leading-8 text-ink">{t.lead}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/products" className={primary}>مشاهده محصولات<ArrowLeft size={18}/></Link>
            <a href="#contact" className={quiet}>تماس با ما</a>
          </div>
        </div>
        <div className="relative grid place-items-center py-6">
          <div aria-hidden="true" className="absolute aspect-square w-4/5 rounded-full bg-brand"/>
          <img src={shoe} alt="کفش ورزشی نارنجی" width="900" height="564" className="relative w-full max-w-xl -rotate-6 drop-shadow-2xl"/>
        </div>
      </div>
    </section>

    <section aria-labelledby="promise-h" className={`${box} grid items-center gap-10 py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]`}>
      <img src={runner} alt="دونده با کفش ورزشی" loading="lazy" width="602" height="900" className="mx-auto max-h-[28rem] w-auto rounded-3xl bg-soft object-contain"/>
      <div>
        <h2 id="promise-h" className="mb-6 text-2xl font-black md:text-3xl">{t.promisesTitle}</h2>
        <ul className="divide-y divide-line border-y border-line">
          {s.features.map((f,i)=>{const I=icons[i%icons.length];return <li key={f} className="flex items-center gap-4 py-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-soft text-brand"><I size={26} variant="Bulk"/></span>
            <div><h3 className="font-bold">{f}</h3>{t.promiseNotes?.[f]&&<p className="text-sm text-ink">{t.promiseNotes[f]}</p>}</div>
          </li>})}
        </ul>
      </div>
    </section>

    <section aria-labelledby="story-h" className="bg-soft py-16">
      <div className={`${box} max-w-3xl`}>
        <h2 id="story-h" className="mb-4 text-2xl font-black md:text-3xl">{t.storyTitle}</h2>
        <SafeHtml html={s.about} className="text-lg leading-9 text-fg"/>
      </div>
    </section>

    <section id="contact" aria-labelledby="visit-h" className={`${box} py-16`}>
      <h2 id="visit-h" className="mb-6 text-2xl font-black md:text-3xl">{t.visitTitle}</h2>
      <address className="grid gap-6 not-italic md:grid-cols-3">
        {contact.map(([I,text,href,ltr],i)=><div key={i} className="flex items-start gap-3">
          <I size={24} variant="Bulk" className="mt-1 shrink-0 text-brand"/>
          {href?<a href={href} dir={ltr?'ltr':undefined} className="text-fg hover:text-brand">{text}</a>:<p className="text-fg">{text}</p>}
        </div>)}
      </address>
    </section>

    <section aria-labelledby="cta-h" className={`${box} pb-16`}>
      <div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-brand p-8 md:flex-row md:items-center md:p-12">
        <h2 id="cta-h" className="text-2xl font-black text-on-brand md:text-3xl">{t.ctaTitle}</h2>
        <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-on-brand px-6 py-3 font-bold text-brand transition-colors hover:bg-soft active:translate-y-px">مشاهده محصولات<ArrowLeft size={18}/></Link>
      </div>
    </section>
  </>
}