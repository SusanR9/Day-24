import ErrorBoundary from "./components/ErrorBoundary";
import BuggyComponent from "./components/BuggyComponent";
import SafeButton from "./components/SafeButton";
import DataFetcher from "./components/DataFetcher";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Error Boundary Demo 🚀</h1>

      {/* Error Boundary 1 */}
      <ErrorBoundary message="Error in Buggy Component">
        <BuggyComponent />
      </ErrorBoundary>

      <br /><br />

      {/* Safe Button */}
      <SafeButton />

      <br /><br />

      {/* Error Boundary 2 */}
      <ErrorBoundary message="Error in Data Fetching">
        <DataFetcher />
      </ErrorBoundary>
    </div>
  );
}

export default App;