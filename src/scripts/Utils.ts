const utils = {
  getDominantColorFromImage(imageObject: HTMLImageElement) {
    if (imageObject == null) return;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    ctx.drawImage(imageObject, 0, 0, 1, 1);
    const i = ctx.getImageData(0, 0, 1, 1).data;
    return (
      "#" +
      ((1 << 24) + (i[0] << 16) + (i[1] << 8) + i[2]).toString(16).slice(1)
    );
  },
  toApproximatePercent(val: number, maxValue: number) {
    let percent = (val / maxValue * 1.0) * 100;
    if (percent < 10) return 10;
    if (percent == 100) return 90;
    else return percent;
  },
  kgToTon(weight: number) {
    if (weight > 1000)
      return (weight / 1000.0).toFixed(2);
    return weight;
  },

  createOverlay(background: string): HTMLElement {
    const div = document.createElement("div");
    div.className = "overlay";
    const backgroundProperty: string = background.includes("gradient") ? "backgroundImage" : "backgroundColor";
    const styles = {
      position: "absolute",
      [backgroundProperty]: background,
      width: "100%",
      height: "100%",
      zIndex: "9999999",
      right: "0",
      top: "0",
    }
    for (let style in styles) {
      div.style[style] = styles[style];
    }
    return div
  },
  
};

export default utils;