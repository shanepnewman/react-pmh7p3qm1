import React, { useState, useEffect } from 'react'
/*
✅ FULL RESTORE + LOGO FIX (STACKBLITZ SAFE)

WHAT THIS VERSION DOES:
- RESTORES all sections and inputs that were accidentally removed
- Uses the correct Ash Grove logo file: /ASHGROVELOGO.png (from public folder)
- Renders the logo with a proper <img> tag (not text)
- Keeps your centered blue title and section dividers
- Does NOT remove or shorten any existing sections

FILE REQUIREMENT (already met per your screenshot):
/public/ASHGROVELOGO.png
*/

const Button = ({ children, ...props }) => (
  <button style={{ background:'#1d4ed8', color:'white', padding:'10px 18px', borderRadius:8, fontSize:15, fontWeight:600 }} {...props}>{children}</button>
)

const Section = ({ title, children }) => (
  <div style={{ marginBottom:16, padding:12, background:'rgba(255,255,255,0.9)', border:'3px solid #1e3a8a', borderRadius:10, overflow:'hidden' }}>
    <h2 style={{ color:'#1e3a8a', fontSize:21, fontWeight:700, textAlign:'center', marginBottom:6 }}>{title}</h2>
    <div style={{ height:1, background:'#1e3a8a', margin:'2px 0 10px' }} />
    {children}
  </div>
)
const parseFraction = (value) => {
  if (!value) return '';

  if (value.includes(' ')) {
    const [whole, fraction] = value.split(' ');
    const [num, denom] = fraction.split('/');
    return Number(whole) + Number(num) / Number(denom);
  }

  if (value.includes('/')) {
    const [num, denom] = value.split('/');
    return Number(num) / Number(denom);
  }

  return Number(value);
};

const Field = ({ label, children }) => (
  <div style={{ display:'flex', flexDirection:'column', marginBottom:8 }}>
    <label style={{ fontSize:15, fontWeight:600 }}>{label}</label>
    {children}
  </div>
)

const gridStyle = { display:'grid', gridTemplateColumns:'100px minmax(0,1fr) minmax(0,1fr)', gap:10 }
const inputStyle = { height:32, padding:'2px 4px', fontSize:17, fontWeight:600, border:'1px solid #999', borderRadius:5 }
const errorStyle = {
  border: '8px solid #dc2626',
  background: '#fee2e2'
};

const isEmpty = v =>
  v === '' || v === null || v === undefined;

const isPctInvalid = v =>
  isEmpty(v) || isNaN(v) || Number(v) < 0 || Number(v) > 100;
``

export default function MidnightMeasurementApp() {
  const initialForm = {
    employeeName:'', crew:'',

    cementSilo1PR:'', cementSilo1SB:'', cementSilo2PR:'', cementSilo2SB:'', cementSilo3PR:'', cementSilo3SB:'', cementSilo4PR:'', cementSilo4SB:'', cementSilo5PR:'', cementSilo5SB:'',

    clinkerSilo1PR:'', clinkerSilo1SB:'', clinkerSilo2PR:'', clinkerSilo2SB:'',

    clinkerTotalizer:'', coalTotalizer:'', bc02Totalizer:'',

    tireTrailersEmpty:'', tireTrailersFull:'', rejectTrailerFull:false, rejectTrailerNumber:'',

    ph:'', conductivity:'',

    naturalGypsumPct:'', syntheticGypsumPct:'', finishMillLimestonePct:'', millScalePct:'', sandPct:'', homosassaAshPct:'', coalPct:'', hardieBoardPct:'',

    reclaimerNorthFt:'', reclaimerSouthFt:'', reclaimerOutsidePct:'', reclaimerDixiePct:'',
    tankDieselFt: '',
    tankGrindingAidGal: '',
    tankMasonryAdditiveGal: '',
    tankCO2Pct: '',
    tankAmmoniaPct: '',
    rdaTotes: '',blendSiloPR: '',
    blendSiloSB: ''
 
    
  }

  const [form, setForm] = useState(initialForm)
  const [log, setLog] = useState([])
  const [timestamp, setTimestamp] = useState('')

  useEffect(() => {
    const d = new Date(); d.setHours(0,0,0,0); setTimestamp(d.toLocaleString())
  }, [])

  const set = (k, v) => setForm({ ...form, [k]: v })
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  
  const errors = {
    employeeName: isEmpty(form.employeeName),
    crew: isEmpty(form.crew),
    clinkerTotalizer: isEmpty(form.clinkerTotalizer),
    coalTotalizer: isEmpty(form.coalTotalizer),
    bc02Totalizer: isEmpty(form.bc02Totalizer),
    ph: isEmpty(form.ph),
    conductivity: isEmpty(form.conductivity),
    reclaimerNorthFt: isEmpty(form.reclaimerNorthFt),
    reclaimerSouthFt: isEmpty(form.reclaimerSouthFt),
    reclaimerOutsidePct: isPctInvalid(form.reclaimerOutsidePct),
    reclaimerDixiePct: isPctInvalid(form.reclaimerDixiePct),tankDieselFt: isEmpty(form.tankDieselFt),
    tankGrindingAidGal: isEmpty(form.tankGrindingAidGal),
    tankMasonryAdditiveGal: isEmpty(form.tankMasonryAdditiveGal),
    tankCO2Pct: isPctInvalid(form.tankCO2Pct),
    tankAmmoniaPct: isPctInvalid(form.tankAmmoniaPct),
    rdaTotes: isEmpty(form.rdaTotes),
  };
  
  const isFormValid = !Object.values(errors).some(Boolean);
  
  const handleSubmitClick = () => {
    setSubmitAttempted(true);
    if (!isFormValid) return;
    setShowConfirm(true);
  };
  
  const confirmSubmit = () => {
    setLog([...log, { ...form, time: timestamp }]);
    setShowConfirm(false);
    setSubmitAttempted(false);
  };
  
  const cancelSubmit = () => {
    setShowConfirm(false);
  };
  return (
    <div style={{ minHeight:'100vh', padding:20 }}>

      {/* Ash Grove Logo */}
      
<div style={{ display:'flex', justifyContent:'center', marginBottom:10 }}>
  <img
    src="/ASHGROVELOGO.png"
    alt="Ash Grove"
    style={{ maxHeight: 90 }}
  />
</div>

      <h1 style={{ textAlign:'center', fontSize:30, color:'#1e3a8a', marginBottom:20 }}>
        Midnight Inventory Measurements
      </h1>

      <Section title="Operator Information">
        <Field label="Employee Name"><input style={inputStyle} value={form.employeeName} onChange={e=>set('employeeName',e.target.value)} /></Field>
        <Field label="Crew"><select style={inputStyle} value={form.crew} onChange={e=>set('crew',e.target.value)}><option/><option>A</option><option>B</option><option>C</option><option>D</option></select></Field>
      </Section>

      <Section title="Blend Silo">
      <div style={{...gridStyle, fontWeight:700}}>
 
  </div>
  <Field label="Pressure Relief"><input style={inputStyle} value={form.ph} onChange={e=>set('ph',e.target.value)} /></Field>
</Section>

      <Section title="Cement Silos">
        <div style={{...gridStyle,fontWeight:700}}><div>Silo</div><div>Splash Box</div><div>Pressure Relief</div></div>
        {[1,2,3,4,5].map(n => (
          <div key={n} style={{...gridStyle,marginTop:6}}>
            <div>{n}</div>
            <input style={inputStyle} value={form[`cementSilo${n}PR`]} onChange={e=>set(`cementSilo${n}PR`,e.target.value)} />
            <input style={inputStyle} value={form[`cementSilo${n}SB`]} onChange={e=>set(`cementSilo${n}SB`,e.target.value)} />
          </div>
        ))}
      </Section>

      <Section title="Clinker Silos">
        <div style={{...gridStyle,fontWeight:700}}><div>Silo</div><div>Splash Box</div><div>Pressure Relief</div></div>
        {[1,2].map(n => (
          <div key={n} style={{...gridStyle,marginTop:6}}>
            <div>{n}</div>
            <input style={inputStyle} value={form[`clinkerSilo${n}PR`]} onChange={e=>set(`clinkerSilo${n}PR`,e.target.value)} />
            <input style={inputStyle} value={form[`clinkerSilo${n}SB`]} onChange={e=>set(`clinkerSilo${n}SB`,e.target.value)} />
          </div>
        ))}
      </Section>

      <Section title="Totalizers">
        <Field label="Clinker Totalizer"><input style={inputStyle} value={form.clinkerTotalizer} onChange={e=>set('clinkerTotalizer',e.target.value)} /></Field>
        <Field label="Coal Totalizer"><input style={inputStyle} value={form.coalTotalizer} onChange={e=>set('coalTotalizer',e.target.value)} /></Field>
        <Field label="BC02 Totalizer"><input style={inputStyle} value={form.bc02Totalizer} onChange={e=>set('bc02Totalizer',e.target.value)} /></Field>
      </Section>

      <Section title="Tire Trailers">
        <Field label="Empty Trailers"><input style={inputStyle} value={form.tireTrailersEmpty} onChange={e=>set('tireTrailersEmpty',e.target.value)} /></Field>
        <Field label="Full Trailers"><input style={inputStyle} value={form.tireTrailersFull} onChange={e=>set('tireTrailersFull',e.target.value)} /></Field>
        <Field label="Reject Trailer">
          <input type="checkbox" checked={form.rejectTrailerFull} onChange={e=>set('rejectTrailerFull',e.target.checked)} />
          <input style={inputStyle} value={form.rejectTrailerNumber} onChange={e=>set('rejectTrailerNumber',e.target.value)} />
        </Field>
      </Section>

      <Section title="Process Water Readings">
        <Field label="pH"><input style={inputStyle} value={form.ph} onChange={e=>set('ph',e.target.value)} /></Field>
        <Field label="Conductivity"><input style={inputStyle} value={form.conductivity} onChange={e=>set('conductivity',e.target.value)} /></Field>
      </Section>

      <Section title="Material Percentages">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:5 }}>
          <div>{['naturalGypsumPct','syntheticGypsumPct','finishMillLimestonePct','millScalePct'].map((k,i)=>(<Field key={k} label={["Natural Gypsum","Synthetic Gypsum","Finish Mill Limestone","Mill Scale"][i]+' (%)'}><input style={inputStyle} value={form[k]} onChange={e=>set(k,e.target.value)} /></Field>))}</div>
          <div>{['sandPct','homosassaAshPct','coalPct','hardieBoardPct'].map((k,i)=>(<Field key={k} label={["Sand","Homosassa Ash","Coal","Hardie Board"][i]+' (%)'}><input style={inputStyle} value={form[k]} onChange={e=>set(k,e.target.value)} /></Field>))}</div>
        </div>
      </Section>

      <Section title="Reclaimer Piles">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:5 }}>
          <Field label="North Pile (ft)"><input style={inputStyle} value={form.reclaimerNorthFt} onChange={e=>set('reclaimerNorthFt',e.target.value)} /></Field>
          <Field label="South Pile(ft)"><input style={inputStyle} value={form.reclaimerSouthFt} onChange={e=>set('reclaimerSouthFt',e.target.value)} /></Field>
          <Field label="Outside Rock (%)"><input style={inputStyle} value={form.reclaimerOutsidePct} onChange={e=>set('reclaimerOutsidePct',e.target.value)} /></Field>
          <Field label="Dixie Rock (%)"><input style={inputStyle} value={form.reclaimerDixiePct} onChange={e=>set('reclaimerDixiePct',e.target.value)} /></Field>
        </div>
      </Section><Section title="Tank Levels">
  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:5 }}>

    <Field label="Diesel (Ft)">
      <input
        style={inputStyle}
        value={form.tankDieselFt}
        onChange={e => set('tankDieselFt', e.target.value)}
      />
    </Field>

    <Field label="Grinding Aid (Gal)">
      <input
        style={inputStyle}
        value={form.tankGrindingAidGal}
        onChange={e => set('tankGrindingAidGal', e.target.value)}
      />
    </Field>

    <Field label="Masonry Additive (Gal)">
      <input
        style={inputStyle}
        value={form.tankMasonryAdditiveGal}
        onChange={e => set('tankMasonryAdditiveGal', e.target.value)}
      />
    </Field>

    <Field label="CO2 (%)">
      <input
        style={inputStyle}
        value={form.tankCO2Pct}
        onChange={e => set('tankCO2Pct', e.target.value)}
      />
    </Field>

    <Field label="Ammonia (%)">
      <input
        style={inputStyle}
        value={form.tankAmmoniaPct}
        onChange={e => set('tankAmmoniaPct', e.target.value)}
      />
    </Field>

    <Field label="RDA Totes (Number)">
      <input
        style={inputStyle}
        placeholder="e.g. 4.25 or 4 1/4"
        value={form.rdaTotes}
        onChange={e => set('rdaTotes', e.target.value)}
      />
    </Field>

  </div>
</Section>




      <div style={{ display:'flex', justifyContent:'space-between' }}>
        <span>Timestamp: {timestamp}</span>
        <Button
  onClick={handleSubmitClick}
  disabled={!isFormValid}
  style={{
    opacity: isFormValid ? 1 : 0.5,
    cursor: isFormValid ? 'pointer' : 'not-allowed'
    

  }}
>
  Submit Midnight Log
</Button>
      </div>

      <pre style={{ marginTop:12 }}>{JSON.stringify(log,null,2)}</pre>
      
  
      {showConfirm && (
  <div style={{
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  }}>
    <div style={{
      background: 'white',
      padding: 24,
      borderRadius: 20,
      maxWidth: 400,
      width: '90%',
      textAlign: 'center'
    }}>
      <h2 style={{ color:'#1e3a8a' }}>Confirm Submission</h2>
      
      <p>Are you sure you want to submit this Midnight Log?</p>

      <p style={{ fontSize: 14 }}>
        <strong>Employee:</strong> {form.employeeName}<br />
        <strong>Crew:</strong> {form.crew}<br />
        <strong>Timestamp:</strong> {timestamp}
      </p>

      <div style={{ display:'flex', justifyContent:'space-between' }}>
        <Button style={{ background:'#6b7280' }} onClick={cancelSubmit}>
          Cancel
        </Button>
        <Button onClick={confirmSubmit}>


          Yes, Submit
        </Button>
      </div>
    </div>
  </div>
)}
    </div>
  )
}
