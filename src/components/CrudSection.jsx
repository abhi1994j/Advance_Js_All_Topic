import { cn } from "../styles/classNames";
import CodeBlock from "./CodeBlock";
import SectionCard from "./SectionCard";

export default function CrudSection({ crud }) {
  const ops = [
    { key: "create", colorClass: cn("crudCreate"), icon: "✚" },
    { key: "read", colorClass: cn("crudRead"), icon: "👁" },
    { key: "update", colorClass: cn("crudUpdate"), icon: "✎" },
    { key: "delete", colorClass: cn("crudDelete"), icon: "✕" },
  ];

  return (
    <SectionCard icon="🗂" title="CRUD Operations">
      <div className={cn("crudGrid")}>
        {ops.map(({ key, colorClass, icon }) => {
          const item = crud[key];
          if (!item) return null;
          return (
            <div key={key} className={cn("crudCard")}>
              <div className={`${cn("crudLabel")} ${colorClass} flex items-center gap-2`}>
                <span>{icon}</span>
                <span>{item.label}</span>
              </div>
              <CodeBlock code={item.code} />
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
