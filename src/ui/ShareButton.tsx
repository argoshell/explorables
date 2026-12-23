// Copies a link to the sandbox as it is set now.

import { useState } from 'react';
import { hashFor } from './urlState';

export function ShareButton({ page, state }: { page: string; state: Record<string, number> }) {
  const [copied, setCopied] = useState('');
  const link = `${location.href.split('#')[0]}${hashFor(page, state)}`;
  return <button className="btn" onClick={() => void navigator.clipboard?.writeText(link).then(() => setCopied(link), () => {})}>{copied === link ? 'Link copied' : 'Copy a link to this'}</button>;
}
