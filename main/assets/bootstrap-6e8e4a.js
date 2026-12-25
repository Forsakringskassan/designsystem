"use strict";
(() => {
  // node_modules/@forsakringskassan/docs-generator/dist/runtime-bootstrap.mjs
  function forceReflow(element) {
    element.style.display = "none";
    element.offsetHeight;
    element.style.removeProperty("display");
  }
  function closeNested(event) {
    if (!event) {
      return;
    }
    const targetDetails = event;
    if (targetDetails.tagName !== "DETAILS") {
      return;
    }
    if (targetDetails.open) {
      return;
    }
    const openChildren = targetDetails.querySelectorAll("details[open]");
    openChildren.forEach((child) => {
      child.removeAttribute("open");
    });
    const parentList = targetDetails.closest("ul");
    if (!parentList) {
      return;
    }
    forceReflow(parentList);
  }
  function initCloseDetailMenu() {
    const mobileNav = document.querySelector(
      ".docs-mobile-nav-wrapper"
    );
    if (!mobileNav) {
      return;
    }
    mobileNav.addEventListener(
      "toggle",
      ({ target }) => {
        closeNested(target);
      },
      {
        capture: true
      }
    );
  }
  function parsePx(value, defaultValue) {
    const parsed = Number(value.replace("px", ""));
    if (Number.isNaN(parsed)) {
      return defaultValue;
    }
    return parsed;
  }
  function getContentWidth(header) {
    const style = window.getComputedStyle(header);
    const headerPaddingLeft = parsePx(style.paddingLeft, 0);
    const headerPaddingRight = parsePx(style.paddingRight, 0);
    const { width } = header.getBoundingClientRect();
    return width - (headerPaddingLeft + headerPaddingRight);
  }
  function getTopnavMaxWidht(right) {
    const rightSlot = right.querySelector(".docs-page-header__right-slot");
    const rightSlotWidth = rightSlot ? rightSlot.getBoundingClientRect().width : 0;
    const rightWidth = right.getBoundingClientRect().width;
    const rightStyle = getComputedStyle(right);
    const rightGap = parsePx(rightStyle.gap, 0);
    return rightWidth - rightSlotWidth - rightGap;
  }
  function getMenuItemsWidth(items) {
    if (items.length === 0) {
      return 0;
    }
    const totalItemsWidth = items.reduce(
      (total, item) => total + item.scrollWidth,
      0
    );
    const parent = items[0].parentElement;
    let totalGapWidth = 0;
    if (parent) {
      const parentStyle = getComputedStyle(parent);
      const itemGap = parsePx(parentStyle.columnGap || parentStyle.gap, 0);
      totalGapWidth = itemGap * (items.length - 1);
    }
    return totalItemsWidth + totalGapWidth;
  }
  function setMenuItemVisibility(items, visible) {
    const visibility = visible ? "visible" : "hidden";
    for (const item of items) {
      item.style.visibility = visibility;
    }
  }
  function checkLayout(nav) {
    const header = document.querySelector(
      "header .docs-page-header"
    );
    const left = document.querySelector(".docs-page-header__left");
    const right = document.querySelector(
      ".docs-page-header__right"
    );
    const menuItems = Array.from(
      nav.querySelectorAll(".docs-topnav__item")
    );
    header.classList.remove("is-multi-row", "is-single-row");
    document.body.classList.remove("is-mobile");
    setMenuItemVisibility(menuItems, true);
    const leftWidth = left.getBoundingClientRect().width;
    const rightWidth = right.getBoundingClientRect().width;
    const headerWidth = getContentWidth(header);
    const headerStyle = getComputedStyle(header);
    const headerGap = parsePx(headerStyle.gap, 0);
    const totalNeeded = leftWidth + headerGap + rightWidth;
    const headerFit = totalNeeded <= headerWidth;
    header.classList.toggle("is-multi-row", !headerFit);
    header.classList.toggle("is-single-row", headerFit);
    if (headerFit) {
      return;
    }
    const topnavMaxWidth = getTopnavMaxWidht(right);
    const topnavWidth = getMenuItemsWidth(menuItems);
    const topnavFit = topnavWidth < topnavMaxWidth;
    document.body.classList.toggle("is-mobile", !topnavFit);
    setMenuItemVisibility(menuItems, topnavFit);
  }
  function headerLayoutDetector() {
    function updateLayout() {
      const currentNav = document.querySelector("#docs-topnav");
      if (currentNav) {
        checkLayout(currentNav);
      }
    }
    if (!document.querySelector(".docs-page-header")) {
      return;
    }
    updateLayout();
    document.documentElement.classList.remove("loading");
    void document.fonts.ready.then(updateLayout);
    new ResizeObserver(() => {
      requestAnimationFrame(updateLayout);
    }).observe(document.body);
    window.addEventListener("docs:navigation", updateLayout);
  }
  function setup() {
    if (!document.querySelector("#docs-topnav")) {
      return;
    }
    headerLayoutDetector();
    initCloseDetailMenu();
  }
  if (document.readyState === "loading") {
    document.addEventListener("readystatechange", setup, { once: true });
  } else {
    setup();
  }
  function onContentReady(callback) {
    const { readyState } = document;
    if (readyState === "complete" || readyState === "interactive") {
      queueMicrotask(callback);
    } else {
      document.addEventListener("DOMContentLoaded", callback);
    }
  }
  function hasCookie(name) {
    return document.cookie.split("; ").some((row) => row.startsWith(`${name}=`));
  }
  function withCookieConsent(callback) {
    onContentReady(() => {
      if (!document.querySelector(".cookie-warning")) {
        callback();
        return;
      }
      if (!navigator.cookieEnabled) {
        return;
      }
      if (hasCookie("doc-cookie-consent")) {
        callback();
        return;
      }
      const registeredUrl = window.location.href;
      window.addEventListener(
        "doc-cookie-consent",
        () => {
          if (window.location.href === registeredUrl) {
            callback();
          }
        },
        {
          once: true
        }
      );
    });
  }
  window.withCookieConsent = withCookieConsent;
})();
