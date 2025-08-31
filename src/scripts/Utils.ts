type CallbackFunction = (args: any) => any;

export default class Utils {
  private static readonly base: string = "http://localhost:8080/api";
  static fetch(endpoint: string, callback: CallbackFunction) {
    (async () => {
      try {
        const response = await fetch(`${this.base}${endpoint}`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`[HTTP ERROR] Status: ${response.status}`);
        }
        const data = await response.json();
        callback(data);
      } catch (error) {
        alert(error);
      }
    })();
  }
  static getDominantColorFromImage(imageObject: HTMLImageElement) {
    if (imageObject == null) return;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return;
    ctx.drawImage(imageObject, 0, 0, 1, 1);
    const i = ctx.getImageData(0, 0, 1, 1).data;
    return (
      "#" +
      ((1 << 24) + (i[0] << 16) + (i[1] << 8) + i[2]).toString(16).slice(1)
    );
  }
  static getPercentValue(val: number, maxValue: number) {
    let percent = (val / maxValue) * 100;
    if(percent<10) return 10;
    if(percent==100) return 90;
    else return percent
  }
}
