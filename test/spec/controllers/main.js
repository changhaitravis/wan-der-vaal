'use strict';

describe('Controller: MainCtrl', function () {

  beforeEach(module('wanDerVaal'));

  var scope,
    $httpBackend;

  var sampleData = [
    {
      Name: 'Magi',
      Description: 'Supercomputer suite',
      front_end: 'Web',
      UserGroups: ['Science'],
      OwnedBy: { Name: 'NERV' },
      Url: { protocol: 'https', Prod: 'magi.example.com' }
    }
  ];

  beforeEach(inject(function ($controller, $rootScope, _$httpBackend_) {
    scope = $rootScope.$new();
    $httpBackend = _$httpBackend_;
    $controller('MainCtrl', {
      $scope: scope
    });
  }));

  afterEach(function () {
    $httpBackend.verifyNoOutstandingExpectation();
    $httpBackend.verifyNoOutstandingRequest();
  });

  it('should define sortPatterns matching data.json fields', function () {
    $httpBackend.expectGET('data.json').respond(200, sampleData);
    $httpBackend.flush();
    expect(scope.sortPatterns).toEqual(['Name', 'OwnedBy.Name', 'front_end']);
  });

  it('should load data.json and stop loading', function () {
    $httpBackend.expectGET('data.json').respond(200, sampleData);
    expect(scope.loading).toBe(true);
    $httpBackend.flush();
    expect(scope.loading).toBe(false);
    expect(scope.loadError).toBeNull();
    expect(scope.infoSys.length).toBe(1);
    expect(scope.infoSys[0].icon).toBeDefined();
  });

  it('should set loadError when data.json fails to load', function () {
    $httpBackend.expectGET('data.json').respond(500, 'Server Error');
    $httpBackend.flush();
    expect(scope.loading).toBe(false);
    expect(scope.loadError).toBeTruthy();
  });

  it('should clear control and searchText via clearValues', function () {
    $httpBackend.expectGET('data.json').respond(200, sampleData);
    $httpBackend.flush();
    scope.control.type = 'Web';
    scope.searchText = 'Magi';
    expect(scope.hasActiveFilters()).toBe(true);
    scope.clearValues();
    expect(scope.control).toEqual({});
    expect(scope.searchText).toBe('');
    expect(scope.hasActiveFilters()).toBe(false);
  });

  it('should resolve string and object URLs via getUrl', function () {
    $httpBackend.expectGET('data.json').respond(200, sampleData);
    $httpBackend.flush();
    expect(scope.getUrl('melchior.example.com')).toBe('https://melchior.example.com');
    expect(scope.getUrl('http://example.com')).toBe('http://example.com');
    expect(scope.getUrl({ protocol: 'https', Prod: 'magi.example.com' })).toBe('https://magi.example.com');
    expect(scope.getUrl({ protocol: 'https', url: 'docs.example.com' })).toBe('https://docs.example.com');
    expect(scope.getUrl(null)).toBeNull();
  });
});
