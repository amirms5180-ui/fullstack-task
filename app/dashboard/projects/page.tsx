import Button from "../../component/buttons";

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      {/* سه اندازه */}
      <div className="flex items-center gap-4">
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
      </div>

      {/* چهار نوع */}
      <div className="flex items-center gap-4">
        <Button variant="primary">Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="tertiary">Tertiary</Button>
      </div>

      {/* disabled */}
      <div className="flex items-center gap-4">
        <Button disabled>Disabled</Button>
      </div>
    </div>
  );
}