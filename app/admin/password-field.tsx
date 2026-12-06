"use client";
import {useState} from "react";
export default function PasswordField(){const [visible,setVisible]=useState(false);return <div><label className="block" htmlFor="cms-password">Access password</label><input id="cms-password" className="block w-full border rounded p-3" type={visible?"text":"password"} name="password" required maxLength={256} autoComplete="current-password"/><button type="button" className="outline" aria-controls="cms-password" aria-pressed={visible} onClick={()=>setVisible(v=>!v)}>{visible?"Hide password":"Show password"}</button></div>}
