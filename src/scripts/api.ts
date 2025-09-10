type HttpRequestProps =
    | { method: "GET", queryParams?: QueryStringParams }
    | { method: "POST"; body: any }
    | { method: "PATCH"; id: number }
    | { method: "DELETE"; id: number };

type QueryStringParams = { name: string, value: string | number }[];

type CallbackFunction = (args: any) => any;

const getFullUrl = (endpoint: string) => {
    const baseUrl = "http://localhost:8082";
    
    if(endpoint.startsWith("/")) endpoint = endpoint.slice(1);

    // Name of registered microservices
    const servicesNames = {
        aircrafts: "flightfury-aircrafts",
        manufacturers: "flightfury-manufacturers"
    };

    let targetService;
    if (endpoint.toLocaleLowerCase().startsWith("aircrafts"))
        targetService = servicesNames.aircrafts
    else targetService = servicesNames.manufacturers

    

    return `${baseUrl}/${targetService}/${endpoint}`;
}

async function httpFetch(endpoint: string, callback: CallbackFunction, requestProps: HttpRequestProps) {
    try {
        let urlParams = "";
        if (requestProps.method == "GET" && requestProps.queryParams?.length && requestProps.queryParams?.length > 0)
            urlParams = stringifyRequestParams(requestProps.queryParams);

        const response = await fetch(`${getFullUrl(endpoint)}${urlParams}`, {
            ...requestProps,
            headers: { "Content-Type": "application/json" },
        });
        if (!response.ok) {
            throw new Error(`[HTTP ERROR] Status: ${response.status}`);
        }
        const data = await response.json();
        callback(data);

    } catch (error) {
        callback(error);
    }
}

const stringifyRequestParams = (queryStringParams: QueryStringParams) => {
    let urlParams = "?";
    for (const paramKeyValuePair of queryStringParams)
        urlParams += `${paramKeyValuePair.name}=${paramKeyValuePair.value}&`;
    return urlParams.slice(0, urlParams.length - 1)
}

  // function removeEmbeddedKey(obj:unknown){
  //     if(obj && !Object.hasOwn(obj,"_embedded")) return;
  //     const newObj = {}
  //     for(const k in obj){
  //         if(k === "_embedded")
  //         newObj[k] = obj[k]
  //     }
  // }

const api = () => {
    return {
        get(endpoint: string, callback: CallbackFunction, queryParams?: { name: string, value: string | number }[]) {
            httpFetch(endpoint, callback, { method: "GET", queryParams });
        },
        post(endpoint: string, data: any, callback: CallbackFunction) {
            httpFetch(endpoint, callback, { method: "POST", body: data });
        },
    }
}
export default api();