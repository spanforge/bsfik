import { ImageResponse } from "next/og";

export const alt = "BSFIK — Knowledge built to be lived, not shelved";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"space-between", padding:"76px 88px", background:"#EDE4D3", color:"#2A1D14" }}>
      <div style={{ display:"flex", alignItems:"center", gap:16, fontFamily:"serif", fontSize:34 }}><span style={{ color:"#A73B2E", fontSize:54 }}>।</span><span>BSFIK</span></div>
      <div style={{ display:"flex", flexDirection:"column", gap:22 }}>
        <div style={{ display:"flex", flexDirection:"column", fontFamily:"serif", fontSize:75, lineHeight:1.02, letterSpacing:"-2px" }}><span>Knowledge built to be lived,</span><span>not shelved.</span></div>
        <div style={{ color:"#A73B2E", fontFamily:"monospace", fontSize:19, letterSpacing:"2px", textTransform:"uppercase" }}>Bala Srinivasan Foundation for Indic Knowledge</div>
      </div>
    </div>, size
  );
}
