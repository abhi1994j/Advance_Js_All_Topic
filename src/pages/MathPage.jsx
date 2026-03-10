import { cn } from "../styles/classNames";
import { mathData as d } from "../data/mathData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function MathPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="math" />
      <AnimatedSection topic="math" />

      <SectionCard icon="🔢" title="Math Properties">
        <div className={cn("tableWrapper")}>
          <table className={cn("table")}>
            <thead className={cn("tableThead")}>
              <tr>
                <th className={cn("tableTh")}>Property</th>
                <th className={cn("tableTh")}>Description</th>
                <th className={cn("tableTh")}>Value</th>
              </tr>
            </thead>
            <tbody>
              {d.properties.map((p) => (
                <tr key={p.name} className={cn("tableTr")}>
                  <td className={cn("tableTdCode")}>{p.name}</td>
                  <td className={cn("tableTd")}>{p.desc}</td>
                  <td className={cn("tableTdCode")} style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", fontSize: "clamp(11px, 1vw, 13px)" }}>{p.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard icon="⚙️" title="Math Methods">
        <div className={cn("tableWrapper")}>
          <table className={cn("table")}>
            <thead className={cn("tableThead")}>
              <tr>
                <th className={cn("tableTh")}>Method</th>
                <th className={cn("tableTh")}>Description</th>
                <th className={cn("tableTh")}>Example</th>
              </tr>
            </thead>
            <tbody>
              {d.methods.map((m) => (
                <tr key={m.name} className={cn("tableTr")}>
                  <td className={cn("tableTdCode")}>{m.name}</td>
                  <td className={cn("tableTd")}>{m.desc}</td>
                  <td className={cn("tableTdCode")} style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", fontSize: "clamp(11px, 1vw, 13px)" }}>{m.code}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard icon="🛠" title="Use Cases">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.useCases.map((u) => (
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
