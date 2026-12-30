import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronRight, CircleHelp, ExternalLink, Image, Info, Menu, Play, Plus, Search, X } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

const titles = ['Multiple Tabs', 'Menu', 'Autocomplete', 'Collapsible Content', 'Images', 'Slider', 'Tooltips', 'Popups', 'Links', 'CSS Properties', 'iFrames']
const slug = (value) => value.toLowerCase().replaceAll(' ', '-')

export default function MorePages() {
  const { page } = useParams()
  const title = titles.find((item) => slug(item) === page) || titles[0]
  const description = {
    'Multiple Tabs': 'Switch between related content with a compact tab interface.', Menu: 'Explore a simple menu, nested navigation, and a contextual action menu.', Autocomplete: 'Find a team, role, or department from a searchable suggestion list.', 'Collapsible Content': 'Expand sections to reveal additional information.', Images: 'Browse a small gallery and inspect each image at full size.', Slider: 'Move through a carousel or adjust the range control.', Tooltips: 'Hover or focus each control to see contextual help.', Popups: 'Open several dialog types and dismiss them when you are done.', Links: 'Examples of internal routes and useful external resources.', 'CSS Properties': 'Adjust CSS values and see each change applied to the preview.', iFrames: 'Load an embeddable website in a sandboxed frame.',
  }[title]
  return <><div className="page-heading"><div><div className="eyebrow">Component gallery</div><h1>{title}</h1><p>{description}</p></div></div><div className="demo-layout"><section className="panel demo-panel"><DemoByTitle title={title} /></section><aside className="demo-aside"><span className="demo-aside-icon"><Info size={17} /></span><strong>Interactive example</strong><p>Try the controls in this panel. Your preference and input stay local to this page.</p><Link to="/">Back to dashboard <ArrowUpRight size={14} /></Link></aside></div></>
}

function DemoByTitle({ title }) {
  const demos = { 'Multiple Tabs': TabsDemo, Menu: MenuDemo, Autocomplete: AutocompleteDemo, 'Collapsible Content': AccordionDemo, Images: ImagesDemo, Slider: SliderDemo, Tooltips: TooltipsDemo, Popups: PopupsDemo, Links: LinksDemo, 'CSS Properties': CssDemo, iFrames: IframeDemo }
  const Demo = demos[title] || TabsDemo
  return <Demo />
}

function DemoTitle({ eyebrow = 'LIVE PREVIEW', title, detail }) { return <div className="demo-title"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2><p>{detail}</p></div> }

function TabsDemo() {
  const tabs = ['Overview', 'Activity', 'Documents']
  const [active, setActive] = useState(tabs[0])
  return <><DemoTitle title="One space, three views" detail="Choose a tab to switch the content below." /><div className="demo-tabs" role="tablist">{tabs.map((tab) => <button key={tab} role="tab" aria-selected={active === tab} className={active === tab ? 'active' : ''} onClick={() => setActive(tab)}>{tab}</button>)}</div><div className="tab-content"><div className="demo-state-icon"><Info size={19} /></div><strong>{active}</strong><p>{active === 'Overview' ? 'A quick summary of the selected workspace.' : active === 'Activity' ? 'Recent updates and actions appear here.' : 'Shared files and resources are organized here.'}</p></div></>
}

function MenuDemo() {
  const [open, setOpen] = useState(false)
  const [nested, setNested] = useState(false)
  const [context, setContext] = useState(false)
  const [message, setMessage] = useState('Choose an action from the menu.')
  return <><DemoTitle title="Navigation menu" detail="Open the action menu or right-click the context area." /><div className="demo-menu-wrap"><button className="button button-secondary" onClick={() => setOpen(!open)}><Menu size={16} /> Actions <ChevronDown size={15} /></button>{open && <div className="demo-dropdown"><button onClick={() => { setMessage('Create a new item selected.'); setOpen(false) }}><Plus size={15} /> Create new</button><button className="nested-menu-trigger" onMouseEnter={() => setNested(true)} onClick={() => setNested(!nested)}><Info size={15} /> Resources <ChevronRight size={14} />{nested && <span className="nested-menu"><span onClick={(event) => { event.stopPropagation(); setMessage('Guides selected.'); setOpen(false); setNested(false) }}>Guides</span><span onClick={(event) => { event.stopPropagation(); setMessage('Documentation selected.'); setOpen(false); setNested(false) }}>Documentation</span></span>}</button><button onClick={() => { setMessage('Help center selected.'); setOpen(false) }}><CircleHelp size={15} /> Help center</button></div>}</div><div className="context-demo" onContextMenu={(event) => { event.preventDefault(); setContext(!context) }}><strong>Context menu area</strong><span>Right-click here to open the context actions.</span>{context && <div className="context-popover">{['Copy item', 'Rename item', 'Remove item'].map((action) => <button key={action} onClick={() => { setMessage(`${action} selected.`); setContext(false) }}>{action}</button>)}</div>}</div><div className="tab-content"><strong>{message}</strong></div></>
}

function AutocompleteDemo() {
  const choices = ['Engineering', 'Finance', 'Human resources', 'Marketing', 'Operations', 'Product', 'Sales']
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(-1)
  const [selected, setSelected] = useState('')
  const results = choices.filter((choice) => choice.toLowerCase().includes(query.toLowerCase()))
  const choose = (value) => { setSelected(value); setQuery(value); setActive(-1) }
  return <><DemoTitle title="Find a department" detail="Type to filter suggestions. Use the arrow keys to navigate." /><div className="autocomplete"><Search size={16} /><input value={query} onChange={(event) => { setQuery(event.target.value); setSelected(''); setActive(-1) }} onKeyDown={(event) => { if (event.key === 'ArrowDown') { event.preventDefault(); setActive(Math.min(active + 1, results.length - 1)) } if (event.key === 'ArrowUp') { event.preventDefault(); setActive(Math.max(active - 1, 0)) } if (event.key === 'Enter' && results[active]) choose(results[active]); if (event.key === 'Escape') setQuery(selected) }} placeholder="Search departments…" role="combobox" aria-expanded={Boolean(query && results.length)} aria-autocomplete="list" />{query && <button className="icon-button" aria-label="Clear" onClick={() => { setQuery(''); setSelected('') }}><X size={15} /></button>}</div>{query && results.length > 0 && <div className="suggestions" role="listbox">{results.map((result, index) => <button key={result} className={active === index ? 'highlighted' : ''} role="option" aria-selected={selected === result} onClick={() => choose(result)}>{result}{selected === result && <Check size={15} />}</button>)}</div>}{query && results.length === 0 && <p className="demo-feedback">No matching department.</p>}{selected && <p className="demo-feedback">Selected: <strong>{selected}</strong></p>}</>
}

function AccordionDemo() {
  const sections = [{ title: 'What is the employee directory?', body: 'A central place to search employee profiles and review team information.' }, { title: 'Who can edit employee details?', body: 'Workspace administrators can update employee information from the profile page.' }, { title: 'Where are preferences stored?', body: 'Theme and interface preferences are saved in this browser on this device.' }]
  const [open, setOpen] = useState(0)
  return <><DemoTitle title="Frequently asked questions" detail="Choose a section to expand its answer." /><div className="accordion">{sections.map((section, index) => <div className="accordion-item" key={section.title}><button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span>{section.title}</span><ChevronDown className={open === index ? 'expanded' : ''} size={17} /></button>{open === index && <p>{section.body}</p>}</div>)}</div></>
}

const galleryImages = [
  { title: 'Morning light', url: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85' },
  { title: 'Open workspace', url: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1100&q=85' },
  { title: 'Team meeting', url: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85' },
  { title: 'Studio detail', url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1100&q=85' },
]
function ImagesDemo() {
  const [selected, setSelected] = useState(null)
  return <><DemoTitle title="Workspace gallery" detail="Select an image to preview it." /><div className="gallery-grid">{galleryImages.map((item) => <button className="gallery-tile" key={item.title} onClick={() => setSelected(item)}><img src={item.url} alt={item.title} /><span>{item.title}<ArrowUpRight size={14} /></span></button>)}</div>{selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><div className="image-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}><button className="icon-button image-close" aria-label="Close image preview" onClick={() => setSelected(null)}><X size={18} /></button><img src={selected.url} alt={selected.title} /><p>{selected.title}</p><div className="thumbnail-row">{galleryImages.map((item) => <button key={item.title} className={item.title === selected.title ? 'selected' : ''} onClick={() => setSelected(item)}><img src={item.url} alt={item.title} /></button>)}</div></div></div>}</>
}

function SliderDemo() {
  const [slide, setSlide] = useState(0)
  const [value, setValue] = useState(42)
  const next = (direction) => setSlide((slide + direction + galleryImages.length) % galleryImages.length)
  useEffect(() => { const timer = setInterval(() => setSlide((current) => (current + 1) % galleryImages.length), 7000); return () => clearInterval(timer) }, [])
  return <><DemoTitle title="Featured spaces" detail="The image carousel advances automatically every seven seconds." /><div className="carousel"><img src={galleryImages[slide].url} alt={galleryImages[slide].title} /><div className="carousel-caption"><span>{galleryImages[slide].title}</span><div><button className="icon-button" aria-label="Previous slide" onClick={() => next(-1)}><ArrowLeft size={17} /></button><span>{slide + 1} / {galleryImages.length}</span><button className="icon-button" aria-label="Next slide" onClick={() => next(1)}><ArrowRight size={17} /></button></div></div></div><label className="range-demo">Range value <strong>{value}</strong><input type="range" min="0" max="100" value={value} onChange={(event) => setValue(Number(event.target.value))} /></label></>
}

function TooltipsDemo() {
  return <><DemoTitle title="Contextual hints" detail="Hover over or focus each button to see a tooltip." /><div className="tooltip-examples">{[['top', 'Top'], ['right', 'Right'], ['bottom', 'Bottom'], ['left', 'Left']].map(([position, label]) => <button key={position} className={`tooltip-trigger tooltip-${position}`} data-tooltip={`${label} position`}><Info size={16} /> {label}</button>)}</div></>
}

function PopupsDemo() {
  const [modal, setModal] = useState('')
  return <><DemoTitle title="Dialog examples" detail="Open a dialog and close it with its action or the close button." /><div className="popup-actions"><button className="button button-secondary" onClick={() => setModal('alert')}>Show alert</button><button className="button button-secondary" onClick={() => setModal('confirm')}>Confirm action</button><button className="button button-primary" onClick={() => setModal('success')}>Success message</button></div>{modal && <div className="modal-backdrop" role="presentation" onClick={() => setModal('')}><section className="confirm-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}><button className="icon-button modal-close" aria-label="Close dialog" onClick={() => setModal('')}><X size={17} /></button><div className={`modal-icon ${modal === 'success' ? 'success' : ''}`}>{modal === 'success' ? <Check size={20} /> : <Info size={20} />}</div><h2>{modal === 'confirm' ? 'Confirm this action' : modal === 'success' ? 'All set!' : 'Heads up'}</h2><p>{modal === 'confirm' ? 'This example does not change any records.' : modal === 'success' ? 'Your action completed successfully.' : 'This is an example alert dialog.'}</p><div className="modal-actions"><button className="button button-primary" onClick={() => setModal('')}>{modal === 'confirm' ? 'Got it' : 'Close'}</button></div></section></div>}</>
}

function LinksDemo() {
  return <><DemoTitle title="Useful destinations" detail="Move between internal pages and open external resources." /><div className="link-examples"><Link to="/" className="link-example"><span className="demo-state-icon"><ArrowLeft size={17} /></span><span><strong>Dashboard home</strong><small>Internal route · overview</small></span><ChevronRight size={17} /></Link><Link to="/employees" className="link-example"><span className="demo-state-icon"><Search size={17} /></span><span><strong>Employee directory</strong><small>Internal route · people</small></span><ChevronRight size={17} /></Link><a className="link-example" href="https://www.mongodb.com/docs/" target="_blank" rel="noreferrer"><span className="demo-state-icon"><ExternalLink size={17} /></span><span><strong>MongoDB documentation</strong><small>External resource · new tab</small></span><ArrowUpRight size={16} /></a></div></>
}

function CssDemo() {
  const [style, setStyle] = useState({ background: '#f0f7fb', color: '#263746', fontSize: 16, fontWeight: '500', borderRadius: 12, borderStyle: 'solid', shadow: 1, padding: 24, margin: 0, width: 100, height: 190 })
  const change = (key, value) => setStyle({ ...style, [key]: value })
  const controls = [['Background color', 'background', 'color'], ['Text color', 'color', 'color'], ['Font size', 'fontSize', 'range', 12, 32], ['Font weight', 'fontWeight', 'select'], ['Border radius', 'borderRadius', 'range', 0, 40], ['Border style', 'borderStyle', 'select'], ['Box shadow', 'shadow', 'range', 0, 5], ['Padding', 'padding', 'range', 0, 48], ['Margin', 'margin', 'range', 0, 24], ['Width', 'width', 'range', 30, 100], ['Height', 'height', 'range', 120, 280]]
  return <><DemoTitle title="CSS playground" detail="Adjust a property to update the preview immediately." /><div className="css-playground"><div className="css-controls">{controls.map(([label, key, kind, min, max]) => <label className="css-control" key={key}><span>{label}{kind === 'range' && <b>{style[key]}{['width'].includes(key) ? '%' : ['fontSize', 'padding', 'margin', 'borderRadius', 'height'].includes(key) ? 'px' : ''}</b>}</span>{kind === 'color' ? <input type="color" value={style[key]} onChange={(event) => change(key, event.target.value)} /> : kind === 'range' ? <input type="range" min={min} max={max} value={style[key]} onChange={(event) => change(key, Number(event.target.value))} /> : <select value={style[key]} onChange={(event) => change(key, event.target.value)}>{(key === 'fontWeight' ? ['400', '500', '600', '700'] : ['solid', 'dashed', 'dotted', 'double']).map((option) => <option key={option}>{option}</option>)}</select>}</label>)}</div><div className="css-preview-area"><div className="css-preview" style={{ background: style.background, color: style.color, fontSize: `${style.fontSize}px`, fontWeight: style.fontWeight, borderRadius: `${style.borderRadius}px`, borderStyle: style.borderStyle, boxShadow: `0 ${style.shadow * 2}px ${style.shadow * 8}px rgba(35, 57, 72, ${style.shadow / 16})`, padding: `${style.padding}px`, margin: `${style.margin}px`, width: `${style.width}%`, height: `${style.height}px` }}><Image size={20} /><strong>Preview card</strong><span>Your CSS changes update this component live.</span></div></div></div></>
}

function IframeDemo() {
  const [input, setInput] = useState('https://example.com')
  const [url, setUrl] = useState('https://example.com')
  const [error, setError] = useState('')
  const frame = useRef(null)
  const load = (event) => { event.preventDefault(); try { const parsed = new URL(input); if (!['https:', 'http:'].includes(parsed.protocol)) throw new Error('Use an HTTP or HTTPS address.'); setError(''); setUrl(parsed.toString()) } catch { setError('Enter a valid website address beginning with https:// or http://.') } }
  return <><DemoTitle title="Embed a website" detail="Some websites block embedding. If the frame stays blank, that site may disallow it." /><form className="iframe-form" onSubmit={load}><label className="sr-only" htmlFor="iframe-url">Website URL</label><input id="iframe-url" value={input} onChange={(event) => setInput(event.target.value)} /><button className="button button-primary" type="submit"><Play size={15} /> Load</button></form>{error && <p className="form-error">{error}</p>}<div className="iframe-frame"><iframe ref={frame} key={url} src={url} title="External website preview" sandbox="allow-scripts allow-forms allow-popups" referrerPolicy="no-referrer" onError={() => setError('This website does not allow embedding. Try another URL.')} /><span>Embedding blocked? The destination may prohibit iframes.</span></div></>
}