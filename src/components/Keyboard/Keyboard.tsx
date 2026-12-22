import { KeyboardRows, Key } from './KeyboardRows';
import { useAppDispatch } from '../../hooks/useReduxHooks';
import { useKeyDetection } from '../../hooks/useKeyDetection';
import { typeKey } from '../../store/roundActions';

export const Keyboard = (): JSX.Element => {
  const dispatch = useAppDispatch();
  const keyPressed = useKeyDetection((key: string) => dispatch(typeKey(key)));

  // the letter keys are named in lowercase
  const pressedName = keyPressed.length === 1 ? keyPressed.toLowerCase() : keyPressed;
  const isPressed = ({ name, key }: Key): boolean =>
    pressedName === key ||
    (Array.isArray(name) ? name.includes(pressedName) : pressedName === name);

  return (
    <section className="keyboard">
      {KeyboardRows.map((row, rowIndex) => (
        <div className="keyboard-row" key={rowIndex}>
          {row.map((key, index) => (
            <div
              className={isPressed(key) ? 'key key-pressed' : 'key'}
              style={{ flexGrow: key.width ?? 1 }}
              key={index}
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
    </section>
  );
};
