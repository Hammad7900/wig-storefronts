import test from 'node:test'
import assert from 'node:assert/strict'
import {quote} from './server.mjs'
const row={id:'style-0',variant:'short',qty:2,price:0}
test('server price overrides request',()=>assert.equal(quote([row]),19000))
test('reject invalid quantities',()=>{for(const qty of [-1,0,0.1,21])assert.throws(()=>quote([{...row,qty}]))})
test('reject missing variants',()=>assert.throws(()=>quote([{...row,variant:'missing'}])))
