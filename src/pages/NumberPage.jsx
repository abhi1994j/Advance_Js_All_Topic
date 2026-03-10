import { cn } from "../styles/classNames";
import { numberData as d } from "../data/numberData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import ChallengeItem from "../components/ChallengeItem";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function NumberPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="numbers" />
      <AnimatedSection topic="numbers" />

      <SectionCard icon="📌" title="Number Properties">
        <div className={cn("tableWrapper")}>
          <table className={cn("table")}>
            <thead className={cn("tableThead")}>
              <tr>
                <th className={cn("tableTh")}>Property</th>
                <th className={cn("tableTh")}>Description</th>
                <th className={cn("tableTh")}>Example</th>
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

      <SectionCard icon="⚙️" title="Number Methods">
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

      <SectionCard icon="🔢" title="BigInt">
        {d.bigInt.map((b) => (
          <div key={b.name} className={cn("definitionItem")}>
            <div className={cn("definitionName")}>{b.name}</div>
            <p className={cn("definitionDesc")}>{b.desc}</p>
            <CodeBlock code={b.code} />
          </div>
        ))}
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

      <SectionCard icon="🧩" title="Challenging Interview Questions">
        {d.challenges.map((c, i) => (
          <ChallengeItem key={i} num={i + 1} question={c.q} solution={c.solution} />
        ))}
      </SectionCard>
    </div>
  );
}
