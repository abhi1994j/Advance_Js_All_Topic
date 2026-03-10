import { cn } from "../styles/classNames";
import { stringData as d } from "../data/stringData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import ChallengeItem from "../components/ChallengeItem";
import CrudSection from "../components/CrudSection";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

const categories = [...new Set(d.methods.map((m) => m.category))];

export default function StringPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="strings" />
      <AnimatedSection topic="strings" />

      {categories.map((cat) => (
        <SectionCard key={cat} icon="📌" title={`String Methods — ${cat}`}>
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
                {d.methods.filter((m) => m.category === cat).map((m) => (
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
      ))}

      <SectionCard icon="⚛️" title="Popular String Methods in React">
        <div className={cn("definitionGrid")}>
          {d.reactUseCases.map((u) => (
            <div key={u.method} className={cn("definitionItem")}>
              <div className="flex items-center gap-3 mb-2">
                <span className={cn("definitionName")}>{u.method}</span>
                <span className={cn("tagGreen")}>{u.use}</span>
              </div>
              <CodeBlock code={u.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <CrudSection crud={d.crud} />

      <SectionCard icon="🧩" title="Challenging Interview Questions">
        {d.challenges.map((c, i) => (
          <ChallengeItem key={i} num={i + 1} question={c.q} solution={c.solution} />
        ))}
      </SectionCard>
    </div>
  );
}
