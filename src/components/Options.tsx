import { useAppDispatch, useAppSelector } from '../hooks/useReduxHooks';
import { startNewRound } from '../store/roundActions';
import { TextMode, modes } from '../store/slices/roundSlice';
import { Dropdown } from 'react-bootstrap';

export const Options = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.round.mode);

  const renderRadioOptions = (modes: TextMode[]): JSX.Element[] => {
    return modes.map((modeOption: TextMode) => (
      <Dropdown.Item key={modeOption} onClick={() => dispatch(startNewRound(modeOption))}>
        {modeOption}
      </Dropdown.Item>
    ));
  };

  return (
    <div style={{ border: '1px solid black', borderRadius: '25px' }}>
      <Dropdown role="menuitemcheckbox">
        <Dropdown.Toggle variant="none" id="dropdown-basic" style={{ border: '0px' }}>
          {mode}
        </Dropdown.Toggle>
        <Dropdown.Menu>{renderRadioOptions(modes)}</Dropdown.Menu>
      </Dropdown>
    </div>
  );
};
