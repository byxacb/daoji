"use client";

export function PrintButton() {
  return <button className="btn btn-primary" onClick={() => window.print()}>打印这两半</button>;
}
