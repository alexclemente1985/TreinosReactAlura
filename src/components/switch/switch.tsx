import { Switch } from "radix-ui";
import "./styles.css";

const SwitchDemo = ({ texto }: { texto: string }) => (
  <form>
    <div className="SwitchWrapper">
      <Switch.Root className="SwitchRoot" id="opcoes">
        <Switch.Thumb className="SwitchThumb" />
      </Switch.Root>
      <label
        className="Label"
        htmlFor=" opcoes"

      >
        {texto}
      </label>
    </div>   
  </form>
);

export default SwitchDemo;