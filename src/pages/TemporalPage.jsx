import { cn } from "../styles/classNames";
import { temporalData as d } from "../data/temporalData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function TemporalPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="temporal" />
      <AnimatedSection topic="temporal" />

      <SectionCard icon="💡" title="Why Temporal?">
        <div className={cn("definitionItem")}>
          <p className={cn("definitionDesc")}>{d.intro}</p>
        </div>
      </SectionCard>

      <SectionCard icon="📊" title="Temporal vs Legacy Date">
        <div className={cn("tableWrapper")}>
          <table className={cn("table")}>
            <thead className={cn("tableThead")}>
              <tr>
                <th className={cn("tableTh")}>Feature</th>
                <th className={cn("tableTh")}>Date (Legacy)</th>
                <th className={cn("tableTh")}>Temporal (Modern)</th>
              </tr>
            </thead>
            <tbody>
              {d.vsLegacyDate.map((row) => (
                <tr key={row.feature} className={cn("tableTr")}>
                  <td className={cn("tableTd")} style={{ fontWeight: 600, color: "#e2e8f0" }}>{row.feature}</td>
                  <td className={cn("tableTd")} style={{ color: "#f87171" }}>{row.date}</td>
                  <td className={cn("tableTd")} style={{ color: "#4ade80" }}>{row.temporal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard icon="🏗" title="Key Temporal Types">
        <div className={cn("definitionGrid")}>
          {d.keyTypes.map((t) => (
            <div key={t.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{t.name}</div>
              <p className={cn("definitionDesc")}>{t.desc}</p>
              <CodeBlock code={t.code} />
            </div>
          ))}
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
