/* global window */

/**
 * Reloads the current CMS page. Kept in its own module so tests can mock it,
 * because jsdom does not allow window.location to be replaced.
 */
const reloadPage = () => {
  window.location.reload();
};

export default reloadPage;
