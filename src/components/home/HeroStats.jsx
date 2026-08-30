import { stats } from "../../data/stats";
export default function HeroStats(){
 return <section className="stats-strip"><div className="container stats-grid">
  {stats.map(({value,label,icon:Icon}) => <div className="stat-item" key={label}><Icon/><div><b>{value}</b><span>{label}</span></div></div>)}
 </div></section>
}
