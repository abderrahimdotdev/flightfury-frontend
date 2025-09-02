import { useState } from "react";
import Header from "../components/Header";
import Utils from "../scripts/Utils";

export default function () {
  
  const [info,setInfo] = useState({})
  
  const formHandler = (formData)=>{
    // setInfo(formData.get("icaoCode"));
    // console.log(info);
    Utils.post("/aircrafts",JSON.stringify(info),created)
  }
  const created = (data:any) => {
    console.log(data);
  }
  
  const fieldHandler = (field) => {
    setInfo({...info,[field.target.name]:field.target.value})
    // console.log(field.target.value)
  }

  return (
    <>
      {/* <Sidebar /> */}
      <div className="w-auto grow">
        <Header />
        <div className="max-w-5/8 mx-auto bg-white shadow-2xl py-18 px-0  rounded-2xl">
          <h1 className="font-semibold text-3xl text-center mb-10">Create</h1>
          <form name="create" action={formHandler}>
            <div className="flex flex-col">
              <label htmlFor="icaoCode">
                International Civil Aviation Organization Code
              </label>
              <input
                type="text"
                name="icaoCode"
                id="icaoCode"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="manufacturer">Manufacturer</label>
              <input
                type="text"
                name="manufacturer"
                id="manufacturer"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="modelFAA">
                Model FAA (Federal Aviation Administration)
              </label>
              <input
                type="text"
                name="modelFAA"
                id="modelFAA"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="modelBADA">
                Model BADA (Base of Aircraft Data)
              </label>
              <input
                type="text"
                name="modelBADA"
                id="modelBADA"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="physicalClassEngine">
                Physical Class Engine
              </label>
              <input
                type="text"
                name="physicalClassEngine"
                id="physicalClassEngine"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="numEngines">
                Number of engines
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={1}
                name="numEngines"
                id="numEngines"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
               <label htmlFor="length">
                Length (m)
              </label>
              <input
                type="number"
                step={.1}
                min={1}
                name="length"
                id="length"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
               <label htmlFor="height">
                Height (m)
              </label>
              <input
                type="number"
                step={.1}
                min={1}
                name="height"
                id="height"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="wingspan">
                Wingspan (m)
              </label>
              <input
                type="number"
                step={.1}
                min={1}
                name="wingspan"
                id="wingspan"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
               <label htmlFor="maxSpeed">
                Max Speed (km/h)
              </label>
              <input
                type="number"
                min={1}
                max={15000}
                name="maxSpeed"
                id="maxSpeed"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
              <label htmlFor="weight">
                Weight (kg)
              </label>
              <input
                type="number"
                min={1}
                name="weight"
                id="weight"
                onChange={fieldHandler}
                className="p-2 border-1 border-[#878787] rounded-2"
              />
            </div>
            <input
              type="submit"
              value="Create"
              name="create"
              className="p-3 w-full max-w-50 block cursor-pointer mx-auto rounded-md border-1 "
            />
          </form>
        </div>
      </div>
    </>
  );
}
