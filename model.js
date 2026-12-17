const BASE={users:1000,rooms:20,buildings:4,daily:4,students:25,days:20,adopt:70,shots:1.2,photos:3,apiPrice:1,emailCopies:1,hours:2728,months:12,fx:950,hardwareExtra:0,compute:45,cont:10,peak:10,peakHours:48};
function estimate(v){
 const rooms=v.rooms, buildings=Math.min(v.buildings,rooms), sessions=rooms*v.daily*v.days, events=sessions*v.students, ad=v.adopt/100;
 const calls=events*ad*v.shots, emails=events*v.emailCopies, facemeta=v.users*ad*(v.photos+1);
 const software=25764000*(v.hours/2728)*(1+v.cont/100);
 const qty=[rooms,buildings*Math.ceil((rooms/buildings)/7),Math.ceil(rooms*45/305),buildings,Math.max(1,Math.ceil(rooms/40)),rooms,buildings,rooms,buildings];
 const hardware=qty.reduce((sum,n,i)=>sum+n*[57990,117400,123560,95000,590950,65000,75000,15000,95000][i],0)*(1+v.hardwareExtra/100)*(1+v.cont/100);
 const ratio=events/40000, cloud=[['Amazon Rekognition: búsquedas',calls*v.apiPrice/1000],['Metadatos faciales',facemeta*.00001],['Supabase Pro',25],['Cloud Run (presupuesto)',v.compute*(.55+.45*ratio)],['Amazon SES',emails/1000*.16],['Observabilidad',10],['Transferencias',5+7*ratio],['Dominio y DNS',3]],local=[['Electricidad',25*rooms/20],['Mantenimiento',60*rooms/20]];
 const cloudUSD=cloud.reduce((s,x)=>s+x[1],0), localUSD=local.reduce((s,x)=>s+x[1],0), opex=(cloudUSD+localUSD)*v.fx, capex=software+hardware,tco=capex+opex*v.months;
 const b=events/v.days*v.peakHours/24, peak=b*v.peak, extra=Math.max(0,peak-b),extraCalls=extra*ad*v.shots;
 const surcharge=(extraCalls*v.apiPrice/1000+extra*v.emailCopies/1000*.16+(v.compute/3)*(v.peak-1)/9*v.peakHours/48+10*(v.peak-1)/9*v.peakHours/48)*v.fx;
 return {sessions,events,calls,emails,software,hardware,capex,cloud,local,cloudUSD,localUSD,opex,tco,b,peak,extraCalls,surcharge};
}
if(typeof module!=='undefined')module.exports={BASE,estimate};
