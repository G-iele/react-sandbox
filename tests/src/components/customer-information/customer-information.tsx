import { Tooltip } from '../tooltip/tooltip';
import { TooltipCustomerInformationDataHook } from './customer-information.datahooks';

type CustomerInformationProps = {
  customerInformation: {
    name: string;
    department: string;
  };
};

export const CustomerInformation: React.FC<CustomerInformationProps> = ({
  customerInformation
}) => {
  return (
    <Tooltip
      tooltipContent={<div>{customerInformation.department}</div>}
      data-hook={TooltipCustomerInformationDataHook}
    >
      <button>
        <div>{customerInformation.name}</div>
      </button>
    </Tooltip>
  );
};
