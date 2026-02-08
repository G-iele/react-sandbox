import { Tooltip } from './tooltip';
import { render, waitFor } from '@testing-library/react';
import { createTooltipTestkit } from './tooltip.testkit';
import { createRtlAdapter } from '../../testkits/core/rtl.adapter';

describe('Tooltip', () => {
  const tooltipDataHook = 'tooltipDataHook';

  it('should display tooltip on hover and should hide the tooltip on mouse leave', async () => {
    const { baseElement } = render(
      <Tooltip tooltipContent={<div />} data-hook={tooltipDataHook}>
        <div />
      </Tooltip>
    );

    const tooltipTestkit = createTooltipTestkit(createRtlAdapter(baseElement));

    const tooltip = tooltipTestkit.tooltip(tooltipDataHook);

    await tooltip.hover();

    await waitFor(async () => {
      expect(await tooltip.isActive()).toBeTruthy();
    });

    await tooltip.unhover();

    await waitFor(async () => {
      expect(await tooltip.isActive()).not.toBeTruthy();
    });
  });
});
