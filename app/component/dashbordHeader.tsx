import { title } from "process";
type Stat = {
  title: string;
  price: string;
  date: string;
};

export default function () {
  const heade: Stat[] = [
    { title: "Total Projects", price: "25", date: "vs Last month" },
    { title: "Clients", price: "230", date: "vs Last month" },
    { title: "Revenue", price: "$80,520.00", date: "vs Last month" },
    { title: "New Lead", price: "05", date: "vs Last month" },
    { title: "Total Task", price: "25", date: "vs Last month" },
  ];
  return (
    <div className="flex gap-8 h-[134px]">
      {heade.map((heads) => (
        <div
          key={heads.title}
          className="border-black-10 from-primary-12 shadow-drop-2 relative w-full rounded-xl border bg-linear-to-b to-white to-40% p-4"
        >
          <span className="bg-primary-05 absolute top-7 left-0 h-4 w-1 -translate-y-1/2 rounded-r-full" />

          <p className="text-black-05 text-lg font-semibold">{heads.title}</p>
          <p className="text-black-01 pt-3 text-2xl font-bold">{heads.price}</p>
          <p className="text-black-05 flex items-center gap-2">
            {heads.date}
            <span className="border-success-05 bg-success-10 text-success-05 rounded-2xl border px-2 py-0.5">
              +5
            </span>
          </p>
        </div>
      ))}
    </div>
  );
}
