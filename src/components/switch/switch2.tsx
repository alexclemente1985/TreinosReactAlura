
import { Switch } from "@radix-ui/themes";
import "./styles.css";

const SwitchDemo2 = ({ texto }: { texto: string }) => (
  <form>
    <div className="SwitchWrapper">
      <Switch radius="small" variant="soft" size="2" color="crimson"></Switch>
      <label
        className="Label"
        htmlFor=" opcoes"

      >
        {texto}
      </label>
    </div>   
  </form>
);

export default SwitchDemo2;