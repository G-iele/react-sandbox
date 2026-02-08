import { getDataHook } from '../../testkits/adapters/selectors';
import type { TestkitBase } from '../../testkits/adapters/testkit-base';
import type { Testkit } from '../../testkits/testkit';
import {
  TooltipAnchorDataHook,
  TooltipContentDataHook
} from './tooltip.datahooks';

export type TooltipTestkit = {
  tooltip: (dataHook: string) => {
    hover: () => Promise<void>;
    unhover: () => Promise<void>;
    isActive: () => Promise<boolean>;
    exist: () => Promise<boolean>;
  };
};

export const createTooltipTestkit: Testkit<TooltipTestkit> = (
  driver: TestkitBase
) => {
  return {
    tooltip: (dataHook: string) => {
      const getTooltip = () => driver.$(getDataHook(dataHook));
      return {
        hover: () => {
          const tooltipAnchor = getTooltip().$(
            getDataHook(TooltipAnchorDataHook)
          );
          return tooltipAnchor.hover();
        },
        unhover: () => {
          const tooltipAnchor = getTooltip().$(
            getDataHook(TooltipAnchorDataHook)
          );
          return tooltipAnchor.unhover();
        },
        isActive: async () => {
          return driver.$(getDataHook(TooltipContentDataHook)).exist();
        },
        exist: async () => {
          return getTooltip().exist();
        }
      };
    }
  };
};
