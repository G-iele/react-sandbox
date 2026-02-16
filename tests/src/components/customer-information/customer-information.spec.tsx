import { render, waitFor } from '@testing-library/react';
import { createCustomerInforamtionTestkit } from './customer-information.testkit';
import { CustomerInformation } from './customer-information';
import { createRtlAdapter } from '../../testkits/core/rtl.adapter';

describe('Customer information', () => {
  const customerInformation = {
    name: 'Neo',
    department: 'Lego'
  };

  describe('when customer information is given', () => {
    it('should display tooltip', async () => {
      const { baseElement } = render(
        <CustomerInformation customerInformation={customerInformation} />
      );

      const customerInformationTestkit = createCustomerInforamtionTestkit(
        createRtlAdapter(baseElement)
      );

      // const tooltip = await customerInformationTestkit.tooltip.exist();
      // expect(tooltip).toBeTruthy();

      const tooltip = customerInformationTestkit.tooltip;

      expect(await tooltip.exist()).toBeTruthy();

      await tooltip.hover();

      await waitFor(async () => {
        expect(await tooltip.isActive()).toBeTruthy();
      });
    });
  });
});
