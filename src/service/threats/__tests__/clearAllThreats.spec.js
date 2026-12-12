import clearAllThreats from '../clearAllThreats.js';

describe('clearAllThreats', () => {
    it('clears threats from every cell while preserving the rest of the diagram data', () => {
        const cells = [
            {
                id: 'process-1',
                data: {
                    name: 'API Listing',
                    threats: [{ id: 'threat-1' }, { id: 'threat-2' }],
                    hasOpenThreats: true
                }
            },
            {
                id: 'flow-1',
                data: {
                    name: 'Request flow',
                    threats: [{ id: 'threat-3' }],
                    hasOpenThreats: true
                }
            },
            { id: 'actor-1', data: { name: 'Admin' } }
        ];

        const deletedCount = clearAllThreats(cells);

        expect(deletedCount).toBe(3);
        expect(cells).toEqual([
            {
                id: 'process-1',
                data: { name: 'API Listing', threats: [], hasOpenThreats: false }
            },
            {
                id: 'flow-1',
                data: { name: 'Request flow', threats: [], hasOpenThreats: false }
            },
            { id: 'actor-1', data: { name: 'Admin' } }
        ]);
    });

    it('returns zero when no cells contain threats', () => {
        expect(clearAllThreats([{ data: { threats: [] } }, { data: {} }])).toBe(0);
    });
});
