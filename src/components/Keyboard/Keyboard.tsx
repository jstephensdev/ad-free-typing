import { KeyboardRows, key } from './KeyboardRows';
import { useAppDispatch } from '../../hooks/useReduxHooks';
import { useKeyDetection } from '../../hooks/useKeyDetection';
import { typeKey } from '../../store/roundActions';

export const Keyboard = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const keyRows: Array<Array<key>> = KeyboardRows;
  const keyPressed = useKeyDetection((key: string) => dispatch(typeKey(key)));

  // the letter keys are named in lowercase
  const pressedName = keyPressed.length === 1 ? keyPressed.toLowerCase() : keyPressed;
  const isPressed = ({ name, key }: key): boolean =>
    pressedName === key ||
    (Array.isArray(name) ? name.includes(pressedName) : pressedName === name);

  return (
    <section>
      <div className="keyboard">
        {keyRows.map((row: Array<key>, index) => (
          <div className="keyboard-row" key={index}>
            {row.map((key: key) => (
              <div
                className={isPressed(key) ? key.class + ' key-pressed' : key.class}
                key={`${key.id} + ${key.name}`}
              >
                {Array.isArray(key.name) ? (
                  <>
                    <span>{key.name[0]}</span>
                    <span>{key.name[1]}</span>
                  </>
                ) : (
                  key.name
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};
