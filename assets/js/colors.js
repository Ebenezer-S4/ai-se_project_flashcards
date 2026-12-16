const colorMap = {
  green: "#64d583",
  blue: "#91a8f9",
  orange: "#ee955e",
  pink: "#ee92d7",
  purple: "#aa8ef0",
  yellow: "#f5d770",
  default: "#64d583",
};

/**
 * Converts a color name to its hexadecimal value.
 * Uses the default green when the color name is not found.
 *
 * @param {string} colorName - The color name to look up.
 * @returns {string} The hexadecimal color value.
 */
function stringToHex(colorName) {
  const color = colorMap[colorName];

  return color || colorMap.default;
}

/**
 * Accepts a hexadecimal string and returns the corresponding color name key,
 * if found in colorMap. If a match isn't found, null is returned.
 *
 * @param {string} hexValue
 * @returns a color name string
 */

/**
 * Finds the color name matching a hexadecimal value.
 *
 * @param {string} hexValue - The hexadecimal color to look up.
 * @returns {string|null} The matching color name, or null if not found.
 */
function hexToString(hexValue) {
  const colorString = Object.keys(colorMap).find((key) => {
    return colorMap[key] === hexValue;
  });

  return colorString || null;
}

/**
 * Removes all classes containing "_color_" from an HTML element.
 *
 * @param {HTMLElement} element - The element whose classes to update.
 * @returns {void}
 */
function removeColorClasses(element) {
  [...element.classList].forEach((cls) => {
    if (cls.includes("_color_")) {
      element.classList.remove(cls);
    }
  });
}

export { stringToHex, hexToString, removeColorClasses };
