import { generateExportData } from '../threatExportService.js';

describe('generateExportData', () => {
    const diagram = {
        title: 'Export test',
        cells: [
            { id: 'in-scope', data: { type: 'tm.Process', name: 'In scope' } },
            { id: 'out-of-scope', data: { type: 'tm.Process', name: 'Out of scope', outOfScope: true } },
            { id: 'flow', data: { type: 'tm.Flow', name: 'Flow' } }
        ]
    };

    it('includes out-of-scope processes by default for backwards compatibility', () => {
        const result = generateExportData(diagram);

        expect(result.processes.map(process => process.id)).toEqual(['in-scope', 'out-of-scope']);
    });

    it('omits out-of-scope processes when requested without changing flow export', () => {
        const result = generateExportData(diagram, 'all', false, false);

        expect(result.processes.map(process => process.id)).toEqual(['in-scope']);
        expect(result.flows.map(flow => flow.id)).toEqual(['flow']);
    });
});
