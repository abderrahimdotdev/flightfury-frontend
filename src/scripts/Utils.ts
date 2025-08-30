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
  
}


