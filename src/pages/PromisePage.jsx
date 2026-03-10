import { cn } from "../styles/classNames";
import { promiseData as d } from "../data/promiseData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import ChallengeItem from "../components/ChallengeItem";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function PromisePage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="promises" />
      <AnimatedSection topic="promises" />

      <SectionCard icon="💡" title="Why Promises?">
        <div className={cn("definitionItem")}>
          <p className={cn("definitionDesc")}>{d.whyNeeded}</p>
        </div>
        <div className="flex flex-wrap gap-3 mt-4">
          {d.promiseStates.map((s) => (
            <div key={s.state} className="flex-1 min-w-36 bg-[#0a0e1a] rounded-xl border border-[#1e2d3d] p-4">
              <div className={cn("definitionName")}>{s.state}</div>
              <p className={cn("definitionDesc")}>{s.desc}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="📜" title="Basic Promise Patterns">
        <div className={cn("definitionGrid")}>
          {d.basicPromise.map((b) => (
            <div key={b.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{b.name}</div>
              <CodeBlock code={b.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="⚙️" title="Promise Static Methods">
        <div className={cn("definitionGrid")}>
          {d.promiseMethods.map((m) => (
            <div key={m.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{m.name}</div>
              <p className={cn("definitionDesc")}>{m.desc}</p>
              <CodeBlock code={m.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="✨" title="Async / Await Patterns">
        <div className={cn("definitionGrid")}>
          {d.asyncAwait.map((a) => (
            <div key={a.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{a.name}</div>
              <CodeBlock code={a.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="⚛️" title="Use Cases in React">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {d.reactUseCases.map((u) => (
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
