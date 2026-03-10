import { cn } from "../styles/classNames";

export default function SectionCard({ icon, title, children }) {
  return (
    <div className={cn("sectionCard")}>
      <div className={cn("sectionHeader")}>
        <span className={cn("sectionHeaderIcon")}>{icon}</span>
        <h2 className={cn("sectionTitle")}>{title}</h2>
      </div>
      <div className={cn("sectionBody")}>{children}</div>
    </div>
  );
}
