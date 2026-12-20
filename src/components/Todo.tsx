/** Visible placeholder for a fact only the owner can supply. */
export default function Todo({ children }: { children: React.ReactNode }) {
  return <p className="todo">{children}</p>;
}
