import { shallowMount } from '@vue/test-utils';
import TdNavbar from '../Navbar.vue';

describe('TdNavbar', () => {
    it('opens the DFD creation agents in a new window', () => {
        const wrapper = shallowMount(TdNavbar, {
            mocks: {
                $t: key => key,
                $store: {
                    getters: { username: null },
                    state: { packageBuildVersion: '2.4.1', packageBuildState: '-latest' }
                },
                $router: {}
            }
        });

        const processLink = wrapper.find('#nav-dfd-process');
        const threatLink = wrapper.find('#nav-dfd-threat');

        expect(processLink.attributes('href')).toBe('https://syncfusion.boldagent.ai/app/workspace/chat/agents/687255b9-e6ec-41fa-a12a-0a79f5490fce?workspace=1');
        expect(processLink.attributes('target')).toBe('_blank');
        expect(processLink.attributes('rel')).toBe('noopener noreferrer');
        expect(threatLink.attributes('href')).toBe('https://syncfusion.boldagent.ai/app/workspace/chat/agents/3d68d0ee-63de-4e82-8ca0-2ee5419af250?workspace=1');
        expect(threatLink.attributes('target')).toBe('_blank');
        expect(threatLink.attributes('rel')).toBe('noopener noreferrer');

        wrapper.destroy();
    });
});
