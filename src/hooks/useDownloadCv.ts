import { useCallback } from 'react';
import { site } from '../data/site';
import { useToast } from '../context/ToastContext';

/**
 * Downloads the CV defined in site.ts. Checks that the file actually exists
 * first so a missing PDF shows a friendly toast instead of a broken download.
 */
export const useDownloadCv = () => {
  const { showToast } = useToast();

  return useCallback(async () => {
    try {
      const res = await fetch(site.cvPath, { method: 'HEAD', cache: 'no-store' });
      const type = res.headers.get('content-type') ?? '';
      if (!res.ok || type.includes('text/html')) throw new Error('missing');
      const link = document.createElement('a');
      link.href = site.cvPath;
      link.download = site.cvFileName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      showToast('Download Resume', `${site.cvFileName} is downloading.`, 'success');
    } catch {
      showToast('Resume Coming Soon', `The CV isn't uploaded yet. Email ${site.email} for a copy.`);
    }
  }, [showToast]);
};
