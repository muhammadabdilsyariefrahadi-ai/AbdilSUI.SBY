// CreateCounter.tsx
import { useState } from 'react';

interface CreateCounterProps {
  onCreated: (id: string) => void;
}

export function CreateCounter({ onCreated }: CreateCounterProps) {
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setLoading(true);
    try {
      // Simulasi pembuatan counter
      const newCounterId = "0x" + Math.random().toString(16).substr(2, 40);
      onCreated(newCounterId);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleCreate} disabled={loading}>
        {loading ? 'Creating...' : 'Create Counter'}
      </button>
    </div>
  );
}