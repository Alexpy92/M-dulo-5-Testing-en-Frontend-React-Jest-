const esPar = require('./esPar');

describe('Function esPar', () => {
    test('esPar 2 es true', () => {
        expect(esPar(2)).toBe(true);
    });
    
    test('esPar 3 es false', () => {
        expect(esPar(3)).toBe(false);
    });
    
    test('esPar 0 es true', () => {
        expect(esPar(0)).toBe(true);
    });
    
    test('esPar funciona con números negativos', () => {
        expect(esPar(-2)).toBe(true);
        expect(esPar(-3)).toBe(false);
    });
});



