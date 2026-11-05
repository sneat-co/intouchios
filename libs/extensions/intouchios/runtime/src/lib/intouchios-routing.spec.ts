import { intouchiosRoutes } from './intouchios-routing';

describe('intouchiosRoutes', () => {
  it('exposes the lists overview route', () => {
    expect(intouchiosRoutes.some((r) => r.path === 'lists')).toBe(true);
  });

  it('exposes the list detail route with listType + listID params', () => {
    expect(
      intouchiosRoutes.some((r) => r.path === 'list/:listType/:listID'),
    ).toBe(true);
  });

  it('lazy-loads every route via loadComponent', () => {
    for (const route of intouchiosRoutes) {
      expect(typeof route.loadComponent).toBe('function');
    }
  });
});
