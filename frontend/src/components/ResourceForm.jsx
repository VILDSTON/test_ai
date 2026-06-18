import { Save, X } from 'lucide-react';
import { useEffect, useState } from 'react';

const emptyForm = {
  title: '',
  description: ''
};

const ResourceForm = ({ initialValue, onSubmit, onCancel, loading }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(initialValue || emptyForm);
    setErrors({});
  }, [initialValue]);

  const validate = () => {
    const nextErrors = {};

    if (form.title.trim().length < 2) {
      nextErrors.title = 'Title must be at least 2 characters.';
    }

    if (form.description.trim().length < 5) {
      nextErrors.description = 'Description must be at least 5 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit({
      title: form.title.trim(),
      description: form.description.trim()
    });
  };

  return (
    <form onSubmit={handleSubmit} className="panel p-5">
      <div className="grid gap-4">
        <div>
          <label className="label" htmlFor="title">Title</label>
          <input
            id="title"
            className="field mt-1"
            value={form.title}
            onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
            placeholder="API documentation"
          />
          {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
        </div>

        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea
            id="description"
            className="field mt-1 min-h-28 resize-y"
            value={form.description}
            onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
            placeholder="Describe the resource clearly."
          />
          {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description}</p>}
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            <Save size={18} />
            {loading ? 'Saving' : initialValue?._id ? 'Update' : 'Create'}
          </button>
          {initialValue?._id && (
            <button className="btn btn-secondary" type="button" onClick={onCancel} disabled={loading}>
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default ResourceForm;
