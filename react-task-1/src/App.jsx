import { closureDemo, variablesDemo, thisDemo, arrayDemo, asyncDemo, eventLoopDemo } from "./concepts";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>JS Concepts Playground</h1>

      <button onClick={variablesDemo}>Variables / Scope</button><br /><br />
      <button onClick={closureDemo}>Closures</button><br /><br />
      <button onClick={thisDemo}>this / call / apply / bind</button><br /><br />
      <button onClick={arrayDemo}>Array / Object</button><br /><br />
      <button onClick={asyncDemo}>Async / Await</button><br /><br />
      <button onClick={eventLoopDemo}>Async / Await</button><br /><br />

    </div>
  )
}