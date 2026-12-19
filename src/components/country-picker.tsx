"use client";

import { useMemo, useState } from "react";

const codes = ["US","AF","AX","AL","DZ","AS","AD","AO","AI","AQ","AG","AR","AM","AW","AU","AT","AZ","BS","BH","BD","BB","BY","BE","BZ","BJ","BM","BT","BO","BQ","BA","BW","BV","BR","IO","BN","BG","BF","BI","KH","CM","CA","CV","KY","CF","TD","CL","CN","CX","CC","CO","KM","CG","CD","CK","CR","CI","HR","CU","CW","CY","CZ","DK","DJ","DM","DO","EC","EG","SV","GQ","ER","EE","SZ","ET","FK","FO","FJ","FI","FR","GF","PF","TF","GA","GM","GE","DE","GH","GI","GR","GL","GD","GP","GU","GT","GG","GN","GW","GY","HT","HM","VA","HN","HK","HU","IS","IN","ID","IR","IQ","IE","IM","IL","IT","JM","JP","JE","JO","KZ","KE","KI","KP","KR","KW","KG","LA","LV","LB","LS","LR","LY","LI","LT","LU","MO","MG","MW","MY","MV","ML","MT","MH","MQ","MR","MU","YT","MX","FM","MD","MC","MN","ME","MS","MA","MZ","MM","NA","NR","NP","NL","NC","NZ","NI","NE","NG","NU","NF","MK","MP","NO","OM","PK","PW","PS","PA","PG","PY","PE","PH","PN","PL","PT","PR","QA","RE","RO","RU","RW","BL","SH","KN","LC","MF","PM","VC","WS","SM","ST","SA","SN","RS","SC","SL","SG","SX","SK","SI","SB","SO","ZA","GS","SS","ES","LK","SD","SR","SJ","SE","CH","SY","TW","TJ","TZ","TH","TL","TG","TK","TO","TT","TN","TR","TM","TC","TV","UG","UA","AE","GB","UM","UY","UZ","VU","VE","VN","VG","VI","WF","EH","YE","ZM","ZW"] as const;
const names = new Intl.DisplayNames(["en"], { type: "region" });
const countries = codes.map(code => ({ code, name: names.of(code) ?? code })).filter(item => item.name !== item.code).sort((a,b) => a.code === "US" ? -1 : b.code === "US" ? 1 : a.name.localeCompare(b.name));

export function CountryPicker({value,onChange,required=true}:{value:string;onChange:(value:string)=>void;required?:boolean}) {
  const [open,setOpen] = useState(false);
  const [query,setQuery] = useState("");
  const [active,setActive] = useState(false);
  const [index,setIndex] = useState(0);
  const matches = useMemo(() => countries.filter(c => c.name.toLowerCase().includes(query.trim().toLowerCase())),[query]);
  return <div className="relative">
    <label htmlFor="member-country" className="text-xs font-bold tracking-[.1em]">COUNTRY {required && <span aria-label="required" className="text-[#e3c99f]">*</span>}</label>
    <input id="member-country" type="text" role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={open ? "member-country-options" : undefined}
      aria-activedescendant={open && matches[index] ? "country-"+matches[index].code : undefined}
      onKeyDown={event => {
        if (event.key === "Escape") {setOpen(false);setActive(false);return;}
        if (open && event.key === "Enter" && matches[index]) {
          event.preventDefault();
          onChange(matches[index].name);setOpen(false);setActive(false);return;
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const next = open ? Math.max(0,Math.min(matches.length-1,index+(event.key==="ArrowDown"?1:-1))) : 0;
        setOpen(true);setIndex(next);
        requestAnimationFrame(()=>document.getElementById("country-"+matches[next]?.code)?.scrollIntoView({block:"nearest"}));
      }} autoComplete="off" placeholder="Type a country or select from the list" value={active ? query : value} onFocus={() => {setIndex(0);setActive(true);setQuery("");setOpen(true);}} onChange={e => {setIndex(0);setActive(true);setQuery(e.target.value);onChange("");setOpen(true);}} onBlur={() => {setOpen(false);setActive(false);}} required={required} title="Select a country from the suggestions" className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-4 text-base"/>
    {open && <div id="member-country-options" role="listbox" className="absolute z-50 mt-1 max-h-60 w-full overflow-auto border border-[#bda786]/50 bg-[#191714] shadow-xl">{matches.length ? matches.map((c,i) => <button tabIndex={-1} id={"country-"+c.code} data-active={i===index} key={c.code} type="button" role="option" aria-selected={value===c.name} onMouseDown={e=>e.preventDefault()} onClick={()=>{onChange(c.name);setQuery(c.name);setOpen(false);setActive(false);}} className="block data-[active=true]:bg-[#bda786]/20 w-full px-4 py-3 text-left text-sm hover:bg-[#bda786]/20 focus:bg-[#bda786]/20">{c.name}</button>) : <p className="px-4 py-3 text-sm text-[#c2b9ac]">No matching country</p>}</div>}
  </div>;
}
