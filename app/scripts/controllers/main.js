'use strict';

/**
 * @ngdoc function
 * @name wanDerVaal.controller:MainCtrl
 * @description
 * # MainCtrl
 * Controller of the wanDerVaal
 */
angular.module('wanDerVaal')
.controller('MainCtrl', function ($scope, $http, iconService) {

  $scope.control = {};
  $scope.searchText = '';
  $scope.loading = true;
  $scope.loadError = null;
  $scope.infoSys = [];

  $scope.clearValues = function () {
    $scope.control = {};
    $scope.searchText = '';
  };

  $scope.hasActiveFilters = function () {
    return Boolean(
      $scope.searchText ||
      $scope.control.type ||
      $scope.control.userGroup ||
      $scope.control.sort
    );
  };

  $scope.getUrl = function (urlObj) {
    if (!urlObj) {
      return null;
    }
    if (typeof urlObj === 'string') {
      return /^https?:\/\//i.test(urlObj) ? urlObj : 'https://' + urlObj;
    }
    var host = urlObj.Prod || urlObj.url;
    if (!host) {
      return null;
    }
    if (/^https?:\/\//i.test(host)) {
      return host;
    }
    var protocol = urlObj.protocol || 'https';
    return protocol + '://' + host;
  };

  $scope.sortPatterns = ['Name', 'OwnedBy.Name', 'front_end'];

  $http.get('data.json').then(function successCallback(response) {
    var data = Array.isArray(response.data) ? response.data : [];
    $scope.infoSys = data.map(function (sys) {
      sys.icon = iconService.getIconFor(sys);
      return sys;
    });
    $scope.loading = false;
  }, function errorCallback() {
    $scope.loadError = 'Unable to load system data from data.json.';
    $scope.loading = false;
  });
});
