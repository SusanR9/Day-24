function SafeButton() {
  const handleClick = () => {
    try {
      throw new Error("Handled error!");
    } catch (error) {
      console.error(error);
      alert("Error handled safely ✅");
    }
  };

  return <button onClick={handleClick}>Safe Button</button>;
}

export default SafeButton;