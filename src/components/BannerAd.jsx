
import React from 'react';

const BannerAd = () => {
    const adCode = `
    <script type="text/javascript">
      atOptions = {
        'key' : '60f1cfd377614724b601eac750dd4429',
        'format' : 'iframe',
        'height' : 90,
        'width' : 728,
        'params' : {}
      };
    </script>
    <script type="text/javascript" src="//www.highperformanceformat.com/60f1cfd377614724b601eac750dd4429/invoke.js"></script>
  `;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-center pointer-events-none">
            <div className="pointer-events-auto bg-[#0f1014] p-1 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] border-t border-white/10">
                <iframe
                    title="ad-banner"
                    width="728"
                    height="90"
                    style={{ border: 'none', overflow: 'hidden', display: 'block' }}
                    srcDoc={`<html><body style='margin:0;padding:0;background:transparent;display:flex;justify-content:center;align-items:center;'>${adCode}</body></html>`}
                />
            </div>
        </div>
    );
};

export default BannerAd;
