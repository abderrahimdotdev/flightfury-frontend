type CallbackFunction = (args: any) => any;

type HttpRequestMethod = {method:"GET"} | { method:"POST",body:any} | {method:"PATCH",id:number} | {method:"DELETE",id:number}

export default class Utils {
  private static readonly base: string = "http://localhost:8080/api";
  static get(endpoint: string, callback: CallbackFunction) {
    this.fetch(endpoint, callback, {method:"GET"});
  }
  static post(endpoint: string, data: any, callback: CallbackFunction) {
    console.log(data);
    this.fetch(endpoint, callback, {method:"POST",body:data});
  }
  private static fetch(
    endpoint: string,
    callback: CallbackFunction,
    requestMethod: HttpRequestMethod
  ) {
    (async () => {
      try {
        const response = await fetch(`${this.base}${endpoint}`, {
          ...requestMethod,
          headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
          throw new Error(`[HTTP ERROR] Status: ${response.status}`);
        }
        const data = await response.json();
        callback(data);
      } catch (error) {
        console.log(error);
        callback(error);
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
    if (percent < 10) return 10;
    if (percent == 100) return 90;
    else return percent;
  }
  static compactWeight(weight: number) {
    if (weight > 1000)
      return (weight / 1000 + (weight % 1000) / 1000).toFixed(1) + " t";
    return weight + " kg";
  }
  static compactDimension(dimension: number) {
    if (dimension < 100) return dimension.toFixed(1);
    else if (dimension < 1000) dimension.toFixed(2);
    return dimension.toFixed(0);
  }
}
