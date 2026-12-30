import { ROUTES } from '@/constants';
import { buildTheme } from '@/theme';
import { buildStackHeaderOptions, safeGoBack, type BackNavigator } from '@/utils';

describe('navigation utilities & routes', () => {
  it('calls back() when navigation history exists', () => {
    const nav: BackNavigator = {
      canGoBack: jest.fn(() => true),
      back: jest.fn(),
      replace: jest.fn(),
    };

    safeGoBack(ROUTES.tabs, nav);

    expect(nav.canGoBack).toHaveBeenCalledTimes(1);
    expect(nav.back).toHaveBeenCalledTimes(1);
    expect(nav.replace).not.toHaveBeenCalled();
  });

  it('falls back to replace() when there is no navigation history', () => {
    const nav: BackNavigator = {
      canGoBack: jest.fn(() => false),
      back: jest.fn(),
      replace: jest.fn(),
    };

    safeGoBack(ROUTES.historyTab, nav);

    expect(nav.canGoBack).toHaveBeenCalledTimes(1);
    expect(nav.back).not.toHaveBeenCalled();
    expect(nav.replace).toHaveBeenCalledWith(ROUTES.historyTab);
  });

  it('builds consistent themed stack header options', () => {
    const darkTheme = buildTheme('dark');
    const options = buildStackHeaderOptions(darkTheme, 'Calculator');

    expect(options.headerShown).toBe(true);
    expect(options.title).toBe('Calculator');
    expect(options.headerBackTitle).toBe('Back');
    expect(options.headerStyle.backgroundColor).toBe(darkTheme.colors.surface);
    expect(options.headerTintColor).toBe(darkTheme.colors.textPrimary);
    expect(options.contentStyle.backgroundColor).toBe(darkTheme.colors.background);
  });

  it('constructs valid typed route objects for dynamic screens', () => {
    expect(ROUTES.recordDetail('rec-123')).toEqual({
      pathname: '/records/[id]',
      params: { id: 'rec-123' },
    });
    expect(ROUTES.categoryDetail('cat-general')).toEqual({
      pathname: '/categories/[id]',
      params: { id: 'cat-general' },
    });
    expect(ROUTES.calculator).toBe('/calculator');
    expect(ROUTES.appearanceSettings).toBe('/settings/appearance');
    expect(ROUTES.securitySettings).toBe('/settings/security');
    expect(ROUTES.infoModal).toBe('/modal/info');
  });
});
