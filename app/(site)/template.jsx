// Each navigation fades the new page in. Opacity only, so sticky and fixed
// elements inside keep working.
export default function Template({ children }) {
  return <div className="page-in">{children}</div>;
}
