// YouTube Like Count Hider - Content Script
(function() {
    'use strict';
    
    // Configuration
    const CONFIG = {
        // Selectors for like count text elements
        LIKE_COUNT_SELECTORS: [
            // Regular YouTube video page
            '#top-level-buttons-computed ytd-toggle-button-renderer:first-child #text',
            '#segmented-like-button #like-button #text',
            'ytd-segmented-like-dislike-button-renderer #like-button #text',
            
            // YouTube Shorts
            'ytd-shorts-player-controls #like-button #text',
            'ytd-shorts-video-engagement-panel #like-button #text',
            '#shorts-player #like-button #text',
            
            // Mobile selectors
            '.slim-video-action-bar-actions button:first-child .button-renderer-text',
            '.mobile-topbar-header-content .like-button-renderer-like-button #text',
            
            // Alternative selectors
            'ytd-toggle-button-renderer[is-icon-button] #text',
            '#like-button yt-button-shape #text'
        ],
        
        // Debounce delay for performance
        DEBOUNCE_DELAY: 100
    };
    
    let debounceTimer = null;
    let isInitialized = false;
    
    /**
     * Hide like count elements using CSS display: none
     */
    function hideLikeCounts() {
        CONFIG.LIKE_COUNT_SELECTORS.forEach(selector => {
            try {
                const elements = document.querySelectorAll(selector);
                elements.forEach(element => {
                    if (element && element.style.display !== 'none') {
                        element.style.display = 'none';
                        element.style.visibility = 'hidden';
                    }
                });
            } catch (error) {
                // Silently handle invalid selectors
            }
        });
        
        // Also hide any elements with like count in their text content
        hideElementsWithLikeCount();
    }
    
    /**
     * Hide elements that contain numeric like counts
     */
    function hideElementsWithLikeCount() {
        // Look for buttons with like counts (e.g., "1.2K", "456", etc.)
        const likeButtons = document.querySelectorAll([
            'ytd-toggle-button-renderer:first-child',
            '#like-button',
            'button[aria-label*="like"]'
        ].join(','));
        
        likeButtons.forEach(button => {
            const textElements = button.querySelectorAll('#text, .button-renderer-text, span');
            textElements.forEach(textElement => {
                if (textElement && isLikeCountText(textElement.textContent)) {
                    textElement.style.display = 'none';
                    textElement.style.visibility = 'hidden';
                }
            });
        });
    }
    
    /**
     * Check if text content appears to be a like count
     */
    function isLikeCountText(text) {
        if (!text || typeof text !== 'string') return false;
        
        const trimmed = text.trim();
        // Match patterns like: "123", "1.2K", "1M", "1,234"
        const likeCountPattern = /^[\d,]+[KMB]?$|^\d{1,3}(,\d{3})*$/;
        return likeCountPattern.test(trimmed) && trimmed !== '0';
    }
    
    /**
     * Debounced version of hideLikeCounts for performance
     */
    function debouncedHideLikeCounts() {
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }
        
        debounceTimer = setTimeout(() => {
            hideLikeCounts();
        }, CONFIG.DEBOUNCE_DELAY);
    }
    
    /**
     * Initialize the extension functionality
     */
    function initialize() {
        if (isInitialized) return;
        
        // Initial hide
        hideLikeCounts();
        
        // Set up MutationObserver to watch for dynamic content changes
        const observer = new MutationObserver(function(mutations) {
            let shouldUpdate = false;
            
            mutations.forEach(function(mutation) {
                // Check if new nodes were added that might contain like counts
                if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
                    for (let node of mutation.addedNodes) {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            // Check if the added node or its children contain like count elements
                            if (containsLikeCountElements(node)) {
                                shouldUpdate = true;
                                break;
                            }
                        }
                    }
                }
                
                // Check for attribute changes that might affect like counts
                if (mutation.type === 'attributes' && 
                    (mutation.attributeName === 'aria-label' || 
                     mutation.attributeName === 'title')) {
                    shouldUpdate = true;
                }
            });
            
            if (shouldUpdate) {
                debouncedHideLikeCounts();
            }
        });
        
        // Start observing
        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['aria-label', 'title']
        });
        
        // Handle navigation changes (YouTube is a SPA)
        let currentUrl = window.location.href;
        setInterval(() => {
            if (window.location.href !== currentUrl) {
                currentUrl = window.location.href;
                // Delay to allow page content to load
                setTimeout(hideLikeCounts, 1000);
                setTimeout(hideLikeCounts, 3000); // Second attempt for slower loading
            }
        }, 1000);
        
        isInitialized = true;
    }
    
    /**
     * Check if an element or its descendants contain like count elements
     */
    function containsLikeCountElements(element) {
        // Check common like button selectors
        const likeSelectors = [
            'ytd-toggle-button-renderer',
            '#like-button',
            '#top-level-buttons-computed',
            'ytd-segmented-like-dislike-button-renderer'
        ];
        
        return likeSelectors.some(selector => {
            return element.matches && element.matches(selector) || 
                   element.querySelector && element.querySelector(selector);
        });
    }
    
    // Wait for page to be ready, then initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
    
    // Also initialize on window load as backup
    window.addEventListener('load', function() {
        setTimeout(initialize, 500);
    });
    
})();