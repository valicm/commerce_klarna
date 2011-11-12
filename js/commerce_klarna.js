(function($) {

Drupal.behaviors.commerceKlarna = {
  attach: function (context, settings) {

    // We use a timeout because the external script from Klarna needs to be
    // fully loaded before this will work. However, it's strange that a timeout
    // of 0 ms will work...
    setTimeout(function() {
      // Initiate the terms using Klarna.
      InitKlarnaInvoiceElements('klarna-invoice-terms', settings.commerceKlarna.eStoreID, 'se');
      
      // Show the invoice terms when clicking the link.
      $('#klarna-invoice-terms').click(function(event) {
        event.preventDefault();
        ShowKlarnaInvoicePopup();
      });
    }, 0);
  
  }
}

})(jQuery);