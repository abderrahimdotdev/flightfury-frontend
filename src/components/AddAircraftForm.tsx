import { useState, type ChangeEvent } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CloseIcon from "../assets/icons/close_icon.svg?react";
import api from "../scripts/api";
import animations from "../scripts/animations";

gsap.registerPlugin(useGSAP);

type FormProps = {
  visible:boolean,
  onShow:any
}
export default function ({visible,onShow}:FormProps) {
  const [formData, setFormData] = useState({});

  const formHandler = () => {
    api.post("/aircrafts", JSON.stringify(formData), created);
  };
  const created = (data: any) => {
    console.log(data);
  };

  const fieldHandler = (field:ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    
    if(field.target.nodeName.toLowerCase() === "select"){
      if(!field?.nativeEvent?.target ) return;

      const selectedOption:HTMLOptionElement = field.nativeEvent.target[field.nativeEvent.target.selectedIndex]
      setFormData({
         ...formData, 
         [field.target.name]: field.target.value,
         manufacturer: selectedOption.text
         });
    }
    else 
    setFormData({ ...formData, [field.target.name]: field.target.value });
  };
  
  animations.useFormAnimation(visible);

  return (
    <div
      className="absolute z-10 w-full h-full bg-[#EDDBC999] left-0 top-0 backdrop-blur-lg"
      style={{ visibility: visible ? "visible" : "hidden" }}
    >
      <div
        className="form-wrapper absolute w-1/2 max-w-[800px] mx-auto bg-[linear-gradient(135deg,#F2E5D9,#ffffff)] shadow-xl py-0 px-0 rounded-3xl left-1/2 top-1/2 -translate-1/2 border-2 border-white"
      >
        <div className="flex flex-row justify-between items-center mb-4 pt-4 pb-2 px-6 mx-auto">
          <h1 className="font-bold text-3xl text-center">
            Add to the gallery
          </h1>
          <button
            className="cursor-pointer p-2 rounded-full text-gray-500  hover:bg-[#e0ccb8] hover:text-gray-600"
            onClick={onShow}
          >
            <CloseIcon className="w-[30px] h-[30px]" />
          </button>
        </div>
        <form name="create" action={formHandler} className="px-6">
          <div className="flex flex-col space-y-2">
            <div className="flex flex-col space-y-2">
              <label htmlFor="icaoCode" className="font-medium text-[hsl(30,15%,33%)]">
                International Civil Aviation Organization Code
              </label>
              <input
                type="text"
                name="icaoCode"
                id="icaoCode"
                onChange={fieldHandler}
                autoFocus={true}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="manufacturer" className="font-medium text-[hsl(30,15%,33%)]">Manufacturer</label>
              <input
                type="text"
                name="manufacturer"
                id="manufacturer"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="modelFAA" className="font-medium text-[hsl(30,15%,33%)]">
                Model FAA (Federal Aviation Administration)
              </label>
              <input
                type="text"
                name="modelFAA"
                id="modelFAA"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="modelBADA" className="font-medium text-[hsl(30,15%,33%)]">
                Model BADA (Base of Aircraft Data)
              </label>
              <input
                type="text"
                name="modelBADA"
                id="modelBADA"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
             <div className="flex flex-col space-y-2">
              <label htmlFor="manufacturerId" className="font-medium text-[hsl(30,15%,33%)]">
                Manufacturer
              </label>
              <select name="manufacturerId" id="manufacturerId" className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"  onChange={fieldHandler}>
                <option value={1}>Northrop</option>
                <option value={2}>Boeing</option>
                <option value={4}>Lockheed</option>
                <option value={6}>Honda</option>
                <option value={7}>Soukhoï</option>
                <option value={8}>North American Aviation</option>
                <option value={9}>CASA</option>
              </select>
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="physicalClassEngine" className="font-medium text-[hsl(30,15%,33%)]">Physical Class Engine</label>
              <input
                type="text"
                name="physicalClassEngine"
                id="physicalClassEngine"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="numEngines" className="font-medium text-[hsl(30,15%,33%)]">Number of engines</label>
              <input
                type="number"
                min={1}
                max={10}
                value={1}
                name="numEngines"
                id="numEngines"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
            <div className="flex flex-row justify-between">
              <div className="flex flex-col space-y-2 w-[32%]">
                <label htmlFor="length" className="font-medium text-[hsl(30,15%,33%)]">Length (m)</label>
                <input
                  type="number"
                  step={0.1}
                  min={1}
                  name="length"
                  id="length"
                  onChange={fieldHandler}
                  className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
                />
              </div>
              <div className="flex flex-col space-y-2 w-[32%]">
                <label htmlFor="height" className="font-medium text-[hsl(30,15%,33%)]">Height (m)</label>
                <input
                  type="number"
                  step={0.1}
                  min={1}
                  name="height"
                  id="height"
                  onChange={fieldHandler}
                  className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
                />
              </div>
              <div className="flex flex-col space-y-2 w-[32%]">
                <label htmlFor="wingspan" className="font-medium text-[hsl(30,15%,33%)]">Wingspan (m)</label>
                <input
                  type="number"
                  step={0.1}
                  min={1}
                  name="wingspan"
                  id="wingspan"
                  onChange={fieldHandler}
                  className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
                />
              </div>
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="maxSpeed" className="font-medium text-[hsl(30,15%,33%)]">Max Speed (km/h)</label>
              <input
                type="number"
                min={1}
                max={15000}
                name="maxSpeed"
                id="maxSpeed"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label htmlFor="weight" className="font-medium text-[hsl(30,15%,33%)]">Weight (kg)</label>
              <input
                type="number"
                min={1}
                name="weight"
                id="weight"
                onChange={fieldHandler}
                className="px-3 py-2 border-1 border-[#828080] rounded-md focus:outline-0 focus:border-[#e0ccb8] focus:shadow-md hover:outline-0 font-bold bg-[#ffffff44]"
              />
            </div>
          </div>
          <input
            type="submit"
            value="Save"
            name="create"
            className="py-3.5 w-44 block cursor-pointer mx-auto rounded-2xl bg-[#e0ccb8] font-semibold border-1 mt-4 mb-6 border-[hsl(30,30%,50%)]"
          />
        </form>
      </div>
    </div>
  );
}
