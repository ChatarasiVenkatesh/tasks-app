export default function PrioritySelector({ priority, setPriority }) {
  const priorities = ["High Priority", "Medium Priority", "Low Priority"];
  return (
    <div className="text-stc flex justify-evenly">
      {priorities.map((item) => (
        <span
          key={item}
          onClick={() => setPriority(item)}
          className={` rounded-full hover:cursor-pointer px-4 py-1 ${
            priority === item ? "bg-bbg text-stc" : "bg-sbg text-ptc"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
