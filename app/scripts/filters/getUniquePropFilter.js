'use strict';

angular.module('wanDerVaal')
.filter('getUniqueProp', function () {
  return function (input, key) {
    if (!Array.isArray(input) || !key) {
      return [];
    }
    var unique = {};
    var uniqueList = [];
    for (var i = 0; i < input.length; i++) {
      var item = input[i];
      if (!item || !item[key]) {
        continue;
      }
      var values = Array.isArray(item[key]) ? item[key] : [item[key]];
      for (var j = 0; j < values.length; j++) {
        var value = values[j];
        if (!Object.prototype.hasOwnProperty.call(unique, value)) {
          unique[value] = true;
          uniqueList.push(value);
        }
      }
    }
    return uniqueList;
  };
});
