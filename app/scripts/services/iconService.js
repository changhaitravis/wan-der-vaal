'use strict';

angular.module('wanDerVaal')
.service('iconService', function () {

  var images = {};
  var fontIcons = {
    'payment': 'fa fa-credit-card',
    'linode': 'fa fa-linode',
    'address book': 'fa fa-address-book',
    'directory': 'fa fa-address-book',
    'database': 'fa fa-database',
    'table': 'fa fa-database',
    'grid': 'fa fa-database',
    'calendar': 'fa fa-calendar',
    'git': 'fa fa-code-fork',
    'vcard': 'fa fa-code-fork',
    'authentication': 'fa fa-unlock',
    'identity': 'fa fa-id-badge',
    'trust': 'fa fa-handshake-o',
    'booking': 'fa fa-plane',
    'global': 'fa fa-globe',
    'navigation': 'fa fa-compass',
    'location': 'fa fa-map-marker',
    'time': 'fa fa-clock-o',
    'time-tracking': 'fa fa-hourglass-2',
    'logistic': 'fa fa-truck-o',
    'code': 'fa fa-code',
    'archive': 'fa fa-archive',
    'data visualization': 'fa fa-pie-chart',
    'metrics': 'fa fa-area-chart',
    'social-media': 'fa fa-hashtag',
    'laptop': 'fa fa-laptop',
    'upload': 'fa fa-upload',
    'university': 'fa fa-university',
    'document': 'fa fa-file',
    'currency': 'fa fa-dollar',
    'hyperlink': 'fa fa-chain',
    'windows': 'fa fa-windows',
    'internet explorer': 'fa fa-internet-explorer',
    'drupal': 'fa fa-drupal',
    'wordpress': 'fa fa-wordpress',
    'slack': 'fa fa-slack',
    'automation': 'fa fa-gears',
    'dashboard': 'fa fa-dashboard',
    'data cube': 'fa fa-cube',
    'data warehouse': 'fa fa-cubes',
    'inbox': 'fa fa-inbox',
    'search': 'fa fa-search',
    'support': 'fa fa-support',
    'shopping': 'fa fa-shopping-cart',
    'group': 'fa fa-group',
    'user management': 'fa fa-user-plus',
    'mail': 'fa fa-envelope',
    'data entry': 'fa fa-keyboard-o',
    'terminal': 'fa fa-terminal',
    'tv': 'fa fa-tv'
  };

  if (typeof require === 'function') {
    try {
      var fs = require('fs');
      var path = require('path');
      var imagesDir = path.join(process.cwd(), 'images');
      var files = fs.readdirSync(imagesDir);
      files.forEach(function (filename) {
        var parts = filename.split('.');
        if (parts.length > 1) {
          parts.pop();
        }
        images[parts.join('.').toLowerCase()] = filename;
      });
    } catch (err) {
      // Skip filesystem image discovery when unavailable (e.g., browser or tests).
    }
  }

  function getImagePathFor(infoSys) {
    if (typeof infoSys.Name === 'string') {
      var key = infoSys.Name.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(images, key)) {
        return images[key];
      }
    }
    return null;
  }

  function getFontIconFor(infoSys) {
    // First check for keyword match.
    if (Array.isArray(infoSys.keywords)) {
      for (var i = 0; i < infoSys.keywords.length; i++) {
        var keyword = infoSys.keywords[i];
        if (typeof keyword === 'string') {
          var key = keyword.toLowerCase();
          if (Object.prototype.hasOwnProperty.call(fontIcons, key)) {
            return fontIcons[key];
          }
        }
      }
    }

    // Fallback to front_end, back_end, and data_store.
    var fallbackFields = ['front_end', 'back_end', 'data_store'];
    for (var j = 0; j < fallbackFields.length; j++) {
      var field = infoSys[fallbackFields[j]];
      if (typeof field === 'string') {
        var fieldKey = field.toLowerCase();
        if (Object.prototype.hasOwnProperty.call(fontIcons, fieldKey)) {
          return fontIcons[fieldKey];
        }
      }
    }

    return null;
  }

  this.getIconFor = function (infoSys) {
    if (!infoSys) {
      return null;
    }
    var fontIcon = getFontIconFor(infoSys);
    return {
      image: getImagePathFor(infoSys),
      font: fontIcon ? fontIcon + ' fa-5x' : null
    };
  };

});
