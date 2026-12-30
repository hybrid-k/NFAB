// ==UserScript==
// @name         NFAB
// @namespace    https://github.com/hybrid-k/NFAB
// @version      1.1
// @description  Adblocker for Netflix.
// @author       hybrid-k
// @license      MIT
// @icon         https://cdn.jsdelivr.net/gh/hybrid-k/NFAB@main/NFAB/icon.png
// @match        https://netflix.com/*
// @match        https://*.netflix.com/*
// @updateURL    https://raw.githubusercontent.com/hybrid-k/NFAB/main/nfab.user.js
// @downloadURL  https://raw.githubusercontent.com/hybrid-k/NFAB/main/nfab.user.js
// @run-at       document-start
// @sandbox      raw
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    const parse = JSON.parse;

    function removeAds(title) {
        if (title?.adverts?.adBreaks) {
            title.adverts.adBreaks = [];
        }
    }

    JSON.parse = (text, reviver) => {
        const data = parse(text, reviver);
        [data?.result].flat().forEach(removeAds);
        return data;
    };
})();
