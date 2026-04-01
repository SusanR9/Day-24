function BuggyComponent() {
  const handleClick = () => {
    throw new Error("Crash triggered!");
  };

  return <button onClick={handleClick}>Crash App ❌</button>;
}

export default BuggyComponent;