import { cn } from "../styles/classNames";
import { destructuringData as d } from "../data/destructuringData";
import SectionCard from "../components/SectionCard";
import CodeBlock from "../components/CodeBlock";
import AnimatedSection from "../components/AnimatedSection";
import VisualizerSection from "../components/VisualizerSection";

export default function DestructuringPage() {
  return (
    <div className={cn("contentArea")}>
      <div className={cn("topicHero")}>
        <div className={cn("topicHeroTag")}><span>{d.icon}</span><span>{d.subtitle}</span></div>
        <h1 className={cn("topicHeroTitle")}>{d.title}</h1>
        <p className={cn("topicHeroDesc")}>{d.description}</p>
      </div>

      <VisualizerSection topic="destructuring" />
      <AnimatedSection topic="destructuring" />

      <SectionCard icon="🧱" title="Object Destructuring">
        <div className={cn("definitionGrid")}>
          {d.objectDestructuring.map((item) => (
            <div key={item.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{item.name}</div>
              <CodeBlock code={item.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="📋" title="Array Destructuring">
        <div className={cn("definitionGrid")}>
          {d.arrayDestructuring.map((item) => (
            <div key={item.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{item.name}</div>
              <CodeBlock code={item.code} />
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard icon="🔀" title="Mixed (Object + Array) Destructuring">
        <div className={cn("definitionGrid")}>
          {d.mixedDestructuring.map((item) => (
            <div key={item.name} className={cn("definitionItem")}>
              <div className={cn("definitionName")}>{item.name}</div>
              <CodeBlock code={item.code} />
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
