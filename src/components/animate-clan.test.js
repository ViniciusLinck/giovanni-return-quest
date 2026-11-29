import { afterEach, describe, expect, it, vi } from 'vitest';
import { animateClan } from './animate-clan.js';

class FakeSummary {
  addEventListener(_type, listener) {
    this.listener = listener;
  }
  removeEventListener() {
    this.listener = null;
  }
  click() {
    const event = { preventDefault: vi.fn() };
    this.listener(event);
    return event;
  }
}
class FakeDetails {
  open = false;
  summary = new FakeSummary();
  body = { getBoundingClientRect: () => ({ height: 100 }) };
  querySelector(selector) {
    return selector === 'summary' ? this.summary : this.body;
  }
}
class FakeGsap {
  calls = [];
  set = vi.fn();
  to(_element, options) {
    const tween = { kill: vi.fn(), options };
    this.calls.push(tween);
    return tween;
  }
}
afterEach(() => vi.unstubAllGlobals());
describe('animação dos clãs', () => {
  it('abre, interrompe e fecha sem deixar o painel preso', () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: false }) });
    const details = new FakeDetails();
    const gsap = new FakeGsap();
    const refresh = vi.fn();
    const cleanup = animateClan(details, gsap, refresh);
    expect(details.summary.click().preventDefault).toHaveBeenCalled();
    expect(details.open).toBe(true);
    expect(gsap.calls[0].options.height).toBe('auto');
    details.summary.click();
    expect(gsap.calls[0].kill).toHaveBeenCalled();
    expect(gsap.calls[1].options.height).toBe(0);
    gsap.calls[1].options.onComplete();
    expect(details.open).toBe(false);
    expect(refresh).toHaveBeenCalledOnce();
    cleanup();
    expect(details.summary.listener).toBeNull();
  });
  it('deixa o navegador controlar o painel com movimento reduzido', () => {
    vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) });
    const details = new FakeDetails();
    const gsap = new FakeGsap();
    animateClan(details, gsap, vi.fn());
    expect(details.summary.click().preventDefault).not.toHaveBeenCalled();
    expect(gsap.calls).toHaveLength(0);
  });
});
