// DEMO DATA ONLY. Generated sample values, not from real factory machines.
// Later: replace this file with calls to the backend API.
const DEMO = {
  machines: [
    {id:"LTH-01", name:"CNC Lathe A-01", line:"Line A", status:"running", health:92, service:"12 Nov 2026", downtimeH:0},
    {id:"PRS-04", name:"Hydraulic Press B-04", line:"Line B", status:"breakdown", health:38, service:"02 Oct 2026", downtimeH:4.5},
    {id:"CNV-02", name:"Conveyor C-02", line:"Line C", status:"maintenance", health:67, service:"28 Nov 2026", downtimeH:2.0},
    {id:"DRL-07", name:"Drill Press D-07", line:"Line A", status:"running", health:85, service:"19 Nov 2026", downtimeH:0},
    {id:"MIX-03", name:"Industrial Mixer E-03", line:"Line D", status:"warning", health:58, service:"30 Oct 2026", downtimeH:0},
    {id:"WLD-05", name:"Welding Robot F-05", line:"Line B", status:"running", health:88, service:"21 Nov 2026", downtimeH:0},
    {id:"CMP-01", name:"Air Compressor G-01", line:"Utility", status:"running", health:79, service:"07 Nov 2026", downtimeH:0},
    {id:"PKG-02", name:"Packaging Unit H-02", line:"Line D", status:"breakdown", health:41, service:"15 Oct 2026", downtimeH:1.0}
  ],
  alerts: [
    {sev:"critical", title:"Hydraulic Press B-04 stopped", detail:"Hydraulic pressure fault", time:"2 hours ago"},
    {sev:"critical", title:"Packaging Unit H-02 stopped", detail:"Sensor jam on feed belt", time:"3 hours ago"},
    {sev:"warning", title:"Industrial Mixer E-03 vibration high", detail:"Inspection recommended", time:"5 hours ago"},
    {sev:"info", title:"Conveyor C-02 in scheduled service", detail:"Expected back tomorrow", time:"Yesterday"}
  ],
  weekly: {labels:["W40","W41","W42","W43","W44","W45","W46","W47"], hours:[14,9,18,11,7,12,16,8]},
  causes: {labels:["Mechanical","Electrical","Hydraulic","Operator","Other"], values:[38,24,18,12,8]}
};
