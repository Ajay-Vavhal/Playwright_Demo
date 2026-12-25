import {test,expect} from '@playwright/test';

test.describe.only('Test Suite', () => { 
test.beforeAll('Executing before all tests', async () => {
    console.log('Executing before all tests');
})

test.afterAll('Executing after all tests', async () => {
    console.log('Executing after all tests');
})  

test.beforeEach('Executing before each test', async () => {
    console.log('Executing before each test');
})

test.afterEach('Executing after each test', async () => {
    console.log('Executing after each test');
})  

test('Test Case 1', async () => {
    console.log('Executing Test Case 1');
    expect(true).toBeTruthy();
})      

test('Test Case 2', async () => {
    console.log('Executing Test Case 2');
    expect(true).toBeTruthy();
})    
})      
