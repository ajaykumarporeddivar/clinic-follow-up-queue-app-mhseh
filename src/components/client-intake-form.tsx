import { useState } from 'react';
import { cn } from 'tailwind-merge';
import lucide from 'lucide-react';

interface ClientIntakeFormProps {
  formValues: ClientIntakeFormData;
  setFormValues: (newFormValues: ClientIntakeFormData) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
}

const ClientIntakeForm: React.FC<ClientIntakeFormProps> = ({
  formValues,
  setFormValues,
  handleSubmit,
}) => {
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormValues({
      ...formValues,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-zinc-200 rounded-lg shadow-lg p-4 mb-8">
      <h4 className="font-bold text-zinc-900 tracking-tight mb-4">Client Information:</h4>
      <label>
        <span className="mr-2">Client Name:</span>
        <input
          type="text"
          name="name"
          value={formValues.name}
          onChange={handleInputChange}
          className={cn('block w-full pl-8 py-2 border border-zinc-200 rounded-sm text-zinc-600', {
            'bg-zinc-50': formValues.name,
            'border-zinc-400': !formValues.name,
          })}
        />
      </label>
      <label>
        <span className="mr-2">Contact Info:</span>
        <input
          type="text"
          name="contactInfo"
          value={formValues.contactInfo}
          onChange={handleInputChange}
          className={cn('block w-full pl-8 py-2 border border-zinc-200 rounded-sm text-zinc-600', {
            'bg-zinc-50': formValues.contactInfo,
            'border-zinc-400': !formValues.contactInfo,
          })}
        />
      </label>
      <label>
        <span className="mr-2">Reason for Follow-up:</span>
        <textarea
          name="reasonForFollowup"
          value={formValues.reasonForFollowup}
          onChange={handleInputChange}
          className={cn('block w-full p-2 border border-zinc-200 rounded-sm text-zinc-600', {
            'bg-zinc-50': formValues.reasonForFollowup,
            'border-zinc-400': !formValues.reasonForFollowup,
          })}
        />
      </label>
      <label>
        <span className="mr-2">Urgency:</span>
        <select
          name="urgency"
          value={formValues.urgency}
          onChange={handleInputChange}
          className="block w-full pl-8 py-2 border border-zinc-200 rounded-sm text-zinc-600 bg-zinc-50"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </label>
      <label>
        <span className="mr-2">Next Action Date:</span>
        <input
          type="date"
          name="nextActionDate"
          value={formValues.nextActionDate}
          onChange={handleInputChange}
          className={cn('block w-full pl-8 py-2 border border-zinc-200 rounded-sm text-zinc-600', {
            'bg-zinc-50': formValues.nextActionDate,
            'border-zinc-400': !formValues.nextActionDate,
          })}
        />
      </label>
      <button
        type="submit"
        className="bg-zinc-900 text-white hover:bg-zinc-700 rounded-lg shadow-lg py-2 px-4"
      >
        <lucide:plus size={24} className="mr-2" />
        Add to Queue
      </button>
    </form>
  );
};

export default ClientIntakeForm;