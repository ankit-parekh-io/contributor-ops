import { Link } from "react-router-dom";
export function PreviewBanner() {
  return <div className="universe-notice" aria-label="Project availability"><span><i aria-hidden="true" /> Open-source preview · browser demo and local workspace available</span><Link to="/launch">Release scope →</Link></div>;
}
