import { describe, expect, it } from 'vitest';
import { getDisplayIcon, getIconFor } from './icons.js';
import systems from './data.json';

describe('getIconFor', () => {
  it('maps a system name to a bundled image', () => {
    expect(getIconFor({ Name: 'Infosphere', keywords: [] }).image).toBe('infosphere.jpg');
  });

  it('is case-insensitive on the system name', () => {
    expect(getIconFor({ Name: 'INFOSPHERE', keywords: [] }).image).toBe('infosphere.jpg');
  });

  it('falls back to a keyword icon when there is no image', () => {
    expect(getIconFor({ Name: 'The Vox', keywords: ['tv'] }).font).toContain('fa-tv');
  });

  it('maps payment keyword to the valid Font Awesome class', () => {
    expect(getIconFor({ Name: 'Billing', keywords: ['payment'] }).font).toBe('fa fa-credit-card fa-2x');
  });

  it('falls back to front_end when no keyword matches', () => {
    expect(getIconFor({ Name: 'Nope', keywords: ['zzz'], front_end: 'global' }).font).toContain('fa-globe');
  });

  it('ignores non-string keywords and Object.prototype keys', () => {
    expect(getIconFor({ Name: 'toString', keywords: [null, 42, 'constructor', 'toString'] })).toEqual({
      image: null,
      font: null
    });
  });

  it('returns nulls for unknown systems and null input', () => {
    expect(getIconFor({ Name: 'Nope', keywords: ['zzz'] })).toEqual({ image: null, font: null });
    expect(getIconFor(null)).toEqual({ image: null, font: null });
  });
});

describe('getDisplayIcon', () => {
  it('shows the bundled image when it has not failed to load', () => {
    const icon = getIconFor({ Name: 'Infosphere', keywords: [], front_end: 'Terminal' });
    expect(getDisplayIcon(icon, null)).toEqual({ image: 'infosphere.jpg', font: null });
  });

  it('falls back to the Font Awesome icon when the image fails to load', () => {
    const icon = getIconFor({ Name: 'Infosphere', keywords: [], front_end: 'Terminal' });
    const shown = getDisplayIcon(icon, 'infosphere.jpg');
    expect(shown.image).toBeNull();
    expect(shown.font).toContain('fa-terminal');
  });

  it('falls back to the generic cube when there is no font icon either', () => {
    const icon = getIconFor({ Name: 'Infosphere', keywords: [] });
    expect(getDisplayIcon(icon, 'infosphere.jpg')).toEqual({
      image: null,
      font: 'fa fa-cube fa-2x'
    });
  });

  it('tries a different image after a previous one failed', () => {
    // Card reused for another image-backed system: the earlier failure
    // must not stick to the new image.
    const icon = { image: 'other.jpg', font: 'fa fa-globe fa-2x' };
    expect(getDisplayIcon(icon, 'infosphere.jpg')).toEqual({
      image: 'other.jpg',
      font: null
    });
  });

  it('shows the font icon for systems without an image', () => {
    const icon = getIconFor({ Name: 'The Vox', keywords: ['tv'] });
    const shown = getDisplayIcon(icon, null);
    expect(shown.image).toBeNull();
    expect(shown.font).toContain('fa-tv');
  });
});

describe('data.json', () => {
  it('is a non-empty array with the required fields', () => {
    expect(Array.isArray(systems)).toBe(true);
    expect(systems.length).toBeGreaterThan(0);
    for (const sys of systems) {
      expect(typeof sys.Name).toBe('string');
    }
  });
});
