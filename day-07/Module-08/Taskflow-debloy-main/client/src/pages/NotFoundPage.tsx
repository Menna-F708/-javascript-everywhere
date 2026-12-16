import { Link } from "react-router-dom";
import EmptyState from "../components/ui/EmptyState";
import PageShell from "../components/layout/PageShell";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page not found");

  return (
    <PageShell>
      <EmptyState
        title="Page not found"
        description="The page you're looking for doesn't exist or has moved."
        action={
          <Link to="/" className="empty-btn">
            Back to all tasks
          </Link>
        }
      />
    </PageShell>
  );
}
