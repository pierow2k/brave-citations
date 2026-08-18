/**
 * Toggles the visibility of inline citation buttons on the page.
 * If the hiding style tag already exists, it is removed to show the buttons.
 * Otherwise, a style tag is created and injected to hide them.
 */
(function () {
  const styleId = "hide-inline-citations";
  const existingStyle = document.getElementById(styleId);

  // If the style tag already exists, remove it to restore the citations
  if (existingStyle) {
    existingStyle.remove();
    return;
  }

  // Otherwise, create and inject a style tag to hide the citation buttons
  const styleElement = document.createElement("style");
  styleElement.id = styleId;
  styleElement.textContent =
    "button.inline-citation { display: none !important; }";
  document.head.appendChild(styleElement);
})();
