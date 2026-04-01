import ErrorBoundary from "./components/ErrorBoundary";
import Counter from "./components/Counter";
import UserFetcher from "./components/UserFetcher";
import Form from "./components/Form";
import JokeGenerator from "./components/JokeGenerator";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Mini Projects 🚀</h1>

      <ErrorBoundary message="Counter Error">
        <Counter />
      </ErrorBoundary>

      <hr />

      <ErrorBoundary message="API Error">
        <UserFetcher />
      </ErrorBoundary>

      <hr />

      <Form />

      <hr />

      <ErrorBoundary message="Joke Error">
        <JokeGenerator />
      </ErrorBoundary>
    </div>
  );
}

export default App;
