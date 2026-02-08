import debounce from 'debounce';
import { useCallback, useMemo, useRef, useState } from 'react';
import {
  TooltipAnchorDataHook,
  TooltipContentDataHook
} from './tooltip.datahooks';

type TooltipProps = {
  tooltipContent: React.ReactNode;
  children: React.ReactElement;
  'data-hook': string;
};

export const Tooltip: React.FC<TooltipProps> = ({
  tooltipContent,
  children,
  'data-hook': dataHook
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isActive, setIsActive] = useState(false);

  const setActive = useCallback(() => setIsActive(true), []);
  const setInactive = useCallback(() => {
    if (
      containerRef.current &&
      containerRef.current.contains(document.activeElement)
    ) {
      return;
    }
    setIsActive(false);
  }, []);

  const debouncedSetActive = useMemo(
    () => debounce(setActive, 400),
    [setActive]
  );

  const debouncedSetInactive = useMemo(
    // eslint-disable-next-line react-hooks/refs
    () => debounce(setInactive, 400),
    [setInactive]
  );

  const cancelDebounces = useCallback(() => {
    debouncedSetActive.clear();
    debouncedSetInactive.clear();
  }, [debouncedSetActive, debouncedSetInactive]);

  return (
    <div
      onMouseEnter={() => {
        cancelDebounces();
        debouncedSetActive();
      }}
      onMouseLeave={() => {
        cancelDebounces();
        debouncedSetInactive();
      }}
      onFocus={setActive}
      onBlur={setInactive}
      data-hook={dataHook}
      ref={containerRef}
    >
      <div data-hook={TooltipAnchorDataHook}>{children}</div>
      {isActive && (
        <div
          role="tooltip"
          aria-hidden={!isActive}
          data-hook={TooltipContentDataHook}
        >
          <div>{tooltipContent}</div>
        </div>
      )}
    </div>
  );
};
