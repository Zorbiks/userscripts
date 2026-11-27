// ==UserScript==
// @name         Instagram Enhanced
// @namespace    zorbiks-instagram-enhanced
// @author       Zorbiks
// @version      1.0
// @description  Forces Instagram to serve only H.264 video by blocking VP9/AV1/HEVC support detection, and enables spellcheck in the message composer.
// @match        https://www.instagram.com/*
// @match        https://*.facebook.com/*
// @match        https://www.messenger.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // Force H.264
    if (location.hostname.endsWith('instagram.com')) {
        const originalCanPlayType = HTMLVideoElement.prototype.canPlayType;
        HTMLVideoElement.prototype.canPlayType = function (type) {
            if (!type) return '';
            if (type.includes('avc1')) return originalCanPlayType.call(this, type);
            if (type.includes('vp09') || type.includes('av01') ||
                type.includes('hev1') || type.includes('hvc1')) return '';
            return originalCanPlayType.call(this, type);
        };

        if (typeof MediaSource !== 'undefined' && MediaSource.isTypeSupported) {
            const originalIsTypeSupported = MediaSource.isTypeSupported;
            MediaSource.isTypeSupported = function (type) {
                if (!type) return false;
                if (type.includes('avc1')) return originalIsTypeSupported.call(MediaSource, type);
                if (type.includes('vp09') || type.includes('av01') ||
                    type.includes('hev1') || type.includes('hvc1')) return false;
                return originalIsTypeSupported.call(MediaSource, type);
            };
        }
    }

    // Enable spellcheck in message box
    const BOX = 'div[contenteditable="true"][data-lexical-editor="true"]';

    function fix(el) {
        if (el) el.setAttribute('spellcheck', 'true');
    }

    document.addEventListener('click', (e) => {
        fix(e.target.closest(BOX));
    }, true);

    function fixAll() {
        document.querySelectorAll(BOX).forEach(fix);
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', fixAll);
    } else {
        fixAll();
    }
})();
