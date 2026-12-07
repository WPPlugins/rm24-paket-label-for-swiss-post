=== RM24 Paket-Label for Swiss Post ===
Contributors: agenturroth
Tags: woocommerce, shipping labels, address labels, parcel, switzerland
Requires at least: 6.2
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Print address labels for your WooCommerce orders on A4 label sheets – single or for many orders at once.

== Description ==

**RM24 Paket-Label for Swiss Post** prints clean address labels for your parcels directly from WooCommerce. Choose the first free label on your sheet, so partly used sheets can be used up.

= Features =
* **Single order:** "Print label (PDF)" in the order screen.
* **Many orders:** bulk action "Print shipping labels" in the order list – one label per order, new sheets are added automatically.
* **Label sheets:** A4 with 8 labels (105 × 74 mm) or 4 labels (105 × 148 mm). Other sheets can be added with the filter `rm24_spl_sheets`.
* **Start position:** click the first free label of a partly used sheet.
* **Content:** sender line, recipient (company, name, address, postcode and city in bold, country for foreign addresses), optional phone number and order number.
* **Printer calibration:** shift the print by tenths of a millimeter if your printer does not print exactly.
* **Private:** the PDF is created on the fly and is not stored on the server. No external service is used.
* Works with the WooCommerce order storage (HPOS) and the classic order screen.
* **Translations:** German, French and Italian (English is the base language).

= RM24 Paket-Label for Swiss Post PRO =
The separate PRO add-on (available at [rm24.ch](https://rm24.ch/produkt/rm24-paket-label-for-swiss-post/)) creates franked parcel labels with barcode and tracking number through the Swiss Post interface (Digital Commerce API, own business customer access required) (PostPac Priority, Economy, bulky goods, signature) and shows the tracking link to your customers. This free plugin is fully functional on its own.

This plugin is not affiliated with or endorsed by Swiss Post.

== Installation ==

1. Install the plugin through Plugins → Add New, or upload the plugin folder to `/wp-content/plugins/`.
2. Activate the plugin. WooCommerce must be active.
3. Enter your sender address under RM24 → Swiss Post labels.
4. Open an order and click "Print label (PDF)", or select several orders in the order list and choose "Print shipping labels".
5. Print the PDF at 100 % (actual size), not "fit to page".

== Frequently Asked Questions ==

= The print is a few millimeters off. =
Print at 100 % without scaling. If it is still shifted, set the printer calibration under RM24 → Swiss Post labels.

= Are the labels franked? =
No. The free plugin prints address labels. Franked labels with barcode and tracking number are created by the PRO add-on through the Swiss Post interface.

== External services ==

The RM24 overview page (RM24 → Overview) can show a list of further RM24 plugins. The list is only loaded after you click "Show more RM24 plugins". It is then requested from https://rm24.ch/plugin_updates/modules.json and cached for 12 hours. No data about your site, your shop or its customers is sent; the request only contains the data every web request contains (such as your server's IP address).

The service is provided by RM24 | Roger Roth: [Terms and privacy policy](https://rm24.ch/datenschutzerklaerung/).

The free plugin does not connect to Swiss Post.

== Screenshots ==

1. Settings: sender address, default label sheet, label content and printer calibration.

== Changelog ==

= 1.1.2 =
* Security: the query arguments passed to the rm24_spl_print_args filter are sanitized.

= 1.1.1 =
* Fix: printer calibration now accepts tenths of a millimeter, as described.
* Fix: browser title and PHP notice on the print page for several orders.
* Faster PDF creation for labels with images (used by the PRO add-on).
* PRO badge in the order box is styled correctly.

= 1.1.0 =
* New: real PDF labels with correct umlauts and accents, sender line and order number.
* New: bulk printing for many orders, start position on partly used sheets, printer calibration.
* New: compatible with WooCommerce order storage (HPOS).
* PDFs are no longer stored in the uploads folder.
* Removed the trial period and the placeholder labels with invented shipment numbers.
* Franked labels through the Swiss Post interface moved to the separate PRO add-on.
* New shared RM24 menu; English base language with German, French and Italian translations.

= 1.0.0 =
* Initial release.
