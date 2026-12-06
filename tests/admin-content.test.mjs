import test from "node:test";
import assert from "node:assert/strict";
import {validContent} from "../app/admin/content-validation.mjs";
const fixture={heading:"Heading",accent:"Accent",description:"Description",seoTitle:"Title",seoDescription:"Description",productDescriptions:Array(6).fill("Summary"),productDetails:Array(6).fill("Detail"),serviceDescriptions:Array(3).fill("Service")};
test("valid publication accepted",()=>assert.equal(validContent(fixture),true));
test("invalid or incomplete publication rejected",()=>{for(const v of [null,[],{}, {...fixture,heading:" "},{...fixture,seoTitle:"x".repeat(71)},{...fixture,productDescriptions:Array(6).fill("x".repeat(181))},{...fixture,productDetails:[]},{...fixture,serviceDescriptions:[1,2,3]}])assert.equal(validContent(v),false)});
