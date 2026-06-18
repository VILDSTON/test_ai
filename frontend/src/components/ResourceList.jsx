import { Edit3, Trash2 } from 'lucide-react';

const ResourceList = ({ resources, loading, onEdit, onDelete, deletingId }) => {
  if (loading) {
    return (
      <div className="panel flex min-h-64 items-center justify-center p-6">
        <div className="flex items-center gap-3 text-sm font-semibold text-stone-600 dark:text-slate-300">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-mint border-t-transparent" />
          Loading resources
        </div>
      </div>
    );
  }

  if (resources.length === 0) {
    return (
      <div className="panel flex min-h-64 items-center justify-center p-6 text-center">
        <p className="max-w-sm text-sm text-stone-600 dark:text-slate-400">
          No resources yet. Create the first one from the form.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {resources.map((resource) => (
        <article key={resource._id} className="panel p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="break-words text-lg font-bold text-ink dark:text-slate-100">{resource.title}</h3>
              <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-stone-600 dark:text-slate-400">
                {resource.description}
              </p>
              <p className="mt-3 text-xs font-medium text-stone-500 dark:text-slate-500">
                {new Date(resource.createdAt).toLocaleString()}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button className="btn btn-secondary h-10 w-10 p-0" type="button" onClick={() => onEdit(resource)} aria-label="Edit resource">
                <Edit3 size={18} />
              </button>
              <button
                className="btn btn-danger h-10 w-10 p-0"
                type="button"
                onClick={() => onDelete(resource._id)}
                disabled={deletingId === resource._id}
                aria-label="Delete resource"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ResourceList;
