import { INTOUCHIOS_SERVICE } from '@sneat/extension-intouchios-contract';
import { ListService } from './services';
import { provideIntouchios } from './provide-intouchios';

describe('provideIntouchios', () => {
  it('provides ListService and binds it to INTOUCHIOS_SERVICE', () => {
    const providers = provideIntouchios();
    expect(providers).toContain(ListService);
    expect(providers).toContainEqual({
      provide: INTOUCHIOS_SERVICE,
      useExisting: ListService,
    });
  });
});
