export default function DisplayTask({ task, setAddTask }) {
  const handleClick = () => {
    setAddTask((prev) =>
      prev.map((item) =>
        item.id === task.id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  return (
    <div className="Container">
      <div
        className={task.completed ? "comcircle" : "circle"}
        onClick={handleClick}
      >
        {task.completed ? "✔" : null}
      </div>

      <p
        onClick={handleClick}
        className={task.completed ? "completed" : ""}
      >
        {task.name}
      </p>
    </div>
  );
}