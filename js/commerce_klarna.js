(function($) {

Drupal.behaviors.commerceKlarna = {
  attach: function (context, settings) {

    // Load the external script from Klarna. When it has loaded properly, we'll
    // initiate the invoice terms using the settings for the payment method.
    $.getScript('https://static.klarna.com:444/external/js/klarnainvoice.js', function(data, status) {
      // Initiate the terms using Klarna.
      InitKlarnaInvoiceElements('klarna-invoice-terms', settings.commerceKlarna.eStoreID, 'se', settings.commerceKlarna.charge);
      
      // Show the invoice terms when clicking the link.
      $('#klarna-invoice-terms').click(function(event) {
        event.preventDefault();
        ShowKlarnaInvoicePopup();
      }).removeClass('not-initiated').addClass('initiated');
    });

  }
}

})(jQuery);