import { countDown } from '../countDown';

test('countDown() works as expected', () => {
  const log = vi.spyOn(console, 'log').mockImplementation(() => {});

  countDown(99);

  expect(log).toHaveBeenCalledTimes(100);
  log.mockRestore();
});
