import { useState } from 'react'
import { share } from './logic.js'

export default function App() {
  const [v,set]=useState({Bill:'',Tip:10,People:2});
  return <>{Object.keys(v).map(k=><p key={k}><label>{k} <input type="number" min="0" value={v[k]} onChange={e=>set({...v,[k]:e.target.value})}/></label></p>)}<h2>Each pays ₹{share(+v.Bill,+v.Tip,+v.People)}</h2></>
}
