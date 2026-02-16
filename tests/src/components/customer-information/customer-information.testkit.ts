import type { TestkitBase } from '../../testkits/adapters/testkit-base';
import type { Testkit } from '../../testkits/testkit';
import {
  createTooltipTestkit,
  type TooltipTestkit
} from '../tooltip/tooltip.testkit';
import { TooltipCustomerInformationDataHook } from './customer-information.datahooks';

type CreateCustomerInforamtionTestkit = {
  tooltip: ReturnType<TooltipTestkit['tooltip']>;
};

export const createCustomerInforamtionTestkit: Testkit<
  CreateCustomerInforamtionTestkit
> = (driver: TestkitBase) => {
  const tooltipTestkit = createTooltipTestkit(driver).tooltip(
    TooltipCustomerInformationDataHook
  );

  return {
    tooltip: { ...tooltipTestkit }
  };
};
