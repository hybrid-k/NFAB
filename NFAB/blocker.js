(() => {
  const parse = JSON.parse;

  function removeAds(title) {
    if (title?.adverts?.adBreaks) title.adverts.adBreaks = [];
  }

  JSON.parse = (text, reviver) => {
    const data = parse(text, reviver);
    [data?.result].flat().forEach(removeAds);
    return data;
  };
})();
