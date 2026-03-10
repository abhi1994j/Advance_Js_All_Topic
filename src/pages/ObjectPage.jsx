import { cn } from "../styles/classNames";
import { objectData as d } from "../data/objectData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import ChallengeItem from "../components/ChallengeItem";
import CrudSection from "../components/CrudSection";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function ObjectPage() {
  return (
    <div className={cn("contentArea")}>
      {/* Hero */}
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}>
          <span>{d.icon}</span>
          <span>{d.subtitle}</span>
        </div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="objects" />
      <AnimatedSection topic="objects" />

      {/* Ways to Create */}
      <SectionCard icon="🏗" title="Ways to Create an Object">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.waysToCreate.map((w) => (
            <div key={w.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{w.title}</div>
              <CodeBlock code={w.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Object `this` */}
      <SectionCard icon="👉" title="Object & `this` Keyword">
        <div className={cn("definitionGrid")}>
          {d.objectThis.map((t) => (
            <div key={t.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{t.name}</div>
              <p className={cn("definitionDesc")}>{t.desc}</p>
              <CodeBlock code={t.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* General Methods */}
      <SectionCard icon="⚙️" title="Object General Methods">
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
              {d.generalMethods.map((m) => (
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

      {/* Shallow & Deep Copy */}
      <SectionCard icon="📋" title="Shallow Copy vs Deep Copy">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {d.shallowDeepCopy.map((c) => (
            <div key={c.type} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{c.type}</div>
              <p className={cn("definitionDesc")}>{c.desc}</p>
              <div className={cn("pillGrid")}>
                {c.methods.map((m) => <span key={m} className={cn("pill")}>{m}</span>)}
              </div>
              <CodeBlock code={c.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Protection Methods */}
      <SectionCard icon="🔒" title="Object Protection Methods">
        <div className={cn("definitionGrid")}>
          {d.protectionMethods.map((p) => (
            <div key={p.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{p.name}</div>
              <p className={cn("definitionDesc")}>{p.desc}</p>
              <CodeBlock code={p.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Property Management */}
      <SectionCard icon="🏷" title="Property Management Methods">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.propertyManagement.map((p) => (
            <div key={p.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{p.name}</div>
              <p className={cn("definitionDesc")}>{p.desc}</p>
              <CodeBlock code={p.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* React Use Cases */}
      <SectionCard icon="⚛️" title="Objects in React — Use Cases">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.reactUseCases.map((u) => (
            <div key={u.title} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{u.title}</div>
              <CodeBlock code={u.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      {/* CRUD */}
      <CrudSection crud={d.crud} />

      {/* Challenges */}
      <SectionCard icon="🧩" title="Challenging Interview Questions">
        {d.challenges.map((c, i) => (
          <ChallengeItem key={i} num={i + 1} question={c.q} solution={c.solution} />
        ))}
      </SectionCard>
    </div>
  );
}
