import { cn } from "../styles/classNames";
import { mapData as d } from "../data/mapData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function MapPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="map" />
      <AnimatedSection topic="map" />

      <SectionCard icon="💡" title="Map Introduction">
        <div className={cn("definitionItem")}>
          <p className={cn("definitionDesc")}>{d.mapIntro}</p>
        </div>
      </SectionCard>

      <SectionCard icon="📊" title="Map vs Object">
        <div className={cn("tableWrapper")}>
          <table className={cn("table")}>
            <thead className={cn("tableThead")}>
              <tr>
                <th className={cn("tableTh")}>Feature</th>
                <th className={cn("tableTh")}>Map</th>
                <th className={cn("tableTh")}>Object</th>
              </tr>
            </thead>
            <tbody>
              {d.mapVsObject.map((r) => (
                <tr key={r.feature} className={cn("tableTr")}>
                  <td className={cn("tableTd")} style={{fontWeight:600,color:"#e2e8f0"}}>{r.feature}</td>
                  <td className={cn("tableTd")} style={{color:"#4ade80"}}>{r.map}</td>
                  <td className={cn("tableTd")} style={{color:"#94a3b8"}}>{r.obj}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard icon="⚙️" title="Map Methods">
        <div className={cn("definitionGrid")}>
          {d.mapMethods.map((m) => (
            <div key={m.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{m.name}</div>
              <p className={cn("definitionDesc")}>{m.desc}</p>
              <CodeBlock code={m.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="📝" title="Map Examples">
        <div className={cn("definitionGrid")}>
          {d.mapExamples.map((e) => (
            <div key={e.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{e.title}</div>
              <CodeBlock code={e.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="🔓" title="Map Destructuring">
        <div className={cn("definitionGrid")}>
          {d.mapDestructuring.map((e) => (
            <div key={e.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{e.title}</div>
              <CodeBlock code={e.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="👻" title="WeakMap">
        <div className={cn("definitionItem")} style={{marginBottom:"1rem"}}>
          <p className={cn("definitionDesc")}>{d.weakMap.intro}</p>
        </div>
        <div className={cn("definitionGrid")}>
          {d.weakMap.methods.map((m) => (
            <div key={m.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{m.name}</div>
              <p className={cn("definitionDesc")}>{m.desc}</p>
              <CodeBlock code={m.code} />
            </div>
          ))}
        </div>
        <div className="mt-4">
          <div className={cn("definitionName")} style={{marginBottom:"0.75rem"}}>WeakMap Use Cases</div>
          <div className={cn("definitionGrid")}>
            {d.weakMap.useCases.map((u) => (
              <div key={u.title} className={cn("definitionItem")}>
                <div className={cn("definitionName")}>{u.title}</div>
                <CodeBlock code={u.code} />
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      <SectionCard icon="⚛️" title="React Use Cases">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.reactUseCases.map((u) => (
            <div key={u.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{u.title}</div>
              <CodeBlock code={u.code} />
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
