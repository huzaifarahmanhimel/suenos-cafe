# Order page only

The design file order/index.html works with the last design package and its existing root assets. Its opening button uses the production signup at https://suenoscafe.com/order/#updates and Membership uses /club/.

## Merging into suenoscafe.com

Keep the production header, footer, analytics choices, form scripts and form handler. Do not deploy the standalone design directly over the live Order page because the production signup lives at the same URL.

For an HTML repository, run the following from this folder with Python 3. The optional helper creates order-review.html here and leaves the repository untouched.

    python3 merge-order.py /path/to/suenoscafe/order/index.html

The helper retains the live #updates block, replaces the contents of main, and adds Order-only styles to the head. Review against the current source before merging. It assumes the site already includes the redesign styles for .page-art, .reading, .cta and .allergy and serves /table.webp. For other layouts use the corresponding styles from the full design as a reference. Keep the current shared scripts and other pages.

For a template or a manual merge, use the design main content and inline style, replacing everything between BEGIN UPDATES and END UPDATES with the existing live #updates block, including the form and its status messages. Keep the live main attributes.

Verify the email field, validation and success state in staging, and confirm that See membership opens /club/. No production signup was submitted during design work.
