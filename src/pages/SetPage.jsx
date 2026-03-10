import { cn } from "../styles/classNames";
import { setData as d } from "../data/setData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function SetPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="set" />
      <AnimatedSection topic="set" />

      <SectionCard icon="💡" title="Set Introduction">
        <div className={cn("definitionItem")}>
          <p className={cn("definitionDesc")}>{d.setIntro}</p>
        </div>
      </SectionCard>

      <SectionCard icon="📊" title="Set vs Array">
        <div className={cn("tableWrapper")}>
          <table className={cn("table")}>
            <thead className={cn("tableThead")}>
              <tr>
                <th className={cn("tableTh")}>Feature</th>
                <th className={cn("tableTh")}>Set</th>
                <th className={cn("tableTh")}>Array</th>
              </tr>
            </thead>
            <tbody>
              {d.setVsArray.map((r) => (
                <tr key={r.feature} className={cn("tableTr")}>
                  <td className={cn("tableTd")} style={{fontWeight:600,color:"#e2e8f0"}}>{r.feature}</td>
                  <td className={cn("tableTd")} style={{color:"#4ade80"}}>{r.set}</td>
                  <td className={cn("tableTd")} style={{color:"#94a3b8"}}>{r.arr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard icon="⚙️" title="Set Methods">
        <div className={cn("definitionGrid")}>
          {d.methods.map((m) => (
            <div key={m.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{m.name}</div>
              <p className={cn("definitionDesc")}>{m.desc}</p>
              <CodeBlock code={m.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="📝" title="Set Examples">
        <div className={cn("definitionGrid")}>
          {d.examples.map((e) => (
            <div key={e.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{e.title}</div>
              <CodeBlock code={e.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="👻" title="WeakSet">
        <div className={cn("definitionItem")} style={{marginBottom:"1rem"}}>
          <p className={cn("definitionDesc")}>{d.weakSet.intro}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {d.weakSet.methods.map((m) => (
            <div key={m.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{m.name}</div>
              <p className={cn("definitionDesc")}>{m.desc}</p>
              <CodeBlock code={m.code} />
            </div>
          ))}
        </div>
        <div className={cn("definitionName")} style={{marginBottom:"0.75rem"}}>WeakSet Use Cases</div>
        <div className={cn("definitionGrid")}>
          {d.weakSet.useCases.map((u) => (
            <div key={u.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{u.title}</div>
              <CodeBlock code={u.code} />
            </div>
          ))}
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
