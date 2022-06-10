import * as React from 'react';
import { useRouter } from 'next/router';
import { Tree } from 'components/Benchmark/DomTree';

export default function DomTree(): JSX.Element {
  const { query } = useRouter();
  console.log(query);

  const [measurements, setMeasurements] = React.useState<PerformanceEntryList>(
    []
  );

  if (typeof window !== 'undefined') {
    window.performance.mark('BeginDomTree');
  }

  React.useEffect(() => {
    window.performance.mark('EndDomTree');

    window.performance.measure('measure', 'BeginDomTree', 'EndDomTree');

    setMeasurements(window.performance.getEntriesByName('measure'));
  }, []);

  const depth = query?.depth ? parseInt(query.depth as string, 10) : 10;

  return (
    <>
      <Tree depth={depth} />

      <div className="fixed z-10 top-20 right-5 inset-x-0 shadow text-right">
        Duration:{' '}
        {measurements.length > 0 ? measurements[0].duration.toFixed(2) : ''} ms
      </div>
    </>
  );
}
