/* Blur for WhatsApp Web - Main World Error Handler */

(function privacyMainWorldHandler() {
  if (window.privacyHandlerActive) return;
  window.privacyHandlerActive = true;

  window.addEventListener('error', function handleWaInternalError(event) {
    try {
      const isWaError = event.filename && (
        event.filename.includes('whatsapp') || 
        event.filename.includes('wa') || 
        event.filename.includes('content-modular')
      );

      if (isWaError) {
        console.debug('Blur for WhatsApp Web: WhatsApp Web internal error caught (Main World):', event.message);
      }
    } catch (e) {
    }
  }, true);

  window.addEventListener('unhandledrejection', function handleWaRejection(event) {
    console.debug('Blur for WhatsApp Web: WhatsApp Web internal promise rejection caught (Main World)');
  }, true);
})();
