import test from "node:test";
import assert from "node:assert/strict";
import {validAdminSecret} from "../app/admin/password-policy.mjs";
test("admin password policy preserves legacy secrets and accepts strong short passwords",()=>{for(const v of ["CiFixture1!","a".repeat(64)]) assert.equal(validAdminSecret(v),true);for(const v of [undefined,"","Ab1!short","abcdefghij","Abcdefghi1","a".repeat(257)]) assert.equal(validAdminSecret(v),false)});
