(() => {
  const define = Object.defineProperty;
  const NO_ADS = { adBreaks: () => [], adState: () => null, currentAdBreak: () => undefined };
  const AD_READERS = ['getAdBreaks', 'getAdsDisplayStringParams'];
  const readNothing = () => undefined;

  function silenceReader(target, name) {
    define(target, name, { value: readNothing, writable: true, enumerable: true, configurable: true });
  }

  function emptyAds(state) {
    for (const [name, nothing] of Object.entries(NO_ADS)) {
      if (Object.hasOwn(state, name)) state[name] = nothing();
    }
  }

  Object.defineProperty = function defineProperty(target, name, descriptor) {
    if (AD_READERS.includes(name)) {
      silenceReader(target, name);
      return target;
    }
    define(target, name, descriptor);
    if (Object.hasOwn(target, 'adBreaks')) emptyAds(target);
    return target;
  };
})();
