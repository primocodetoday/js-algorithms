import { reverse } from '../reverse';

it('reverse() reverses a string', () => {
  expect(reverse('awesome')).toBe('emosewa');
  expect(reverse('rithmschool')).toBe('loohcsmhtir');
  expect(reverse('a')).toBe('a');
});
