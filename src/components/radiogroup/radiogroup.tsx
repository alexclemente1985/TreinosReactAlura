import { RadioGroup } from "radix-ui";
import "./style.css";

export interface Opcao {
  id: number;
  opcao: string;
}

const RadioGroupDemo = ({ opcoes }: { opcoes: Opcao[] }) => {
  return (
    <form>
      <RadioGroup.Root
        className="RadioGroupRoot"
        defaultValue="Outro"
        aria-label="Gênero"
      >
        {opcoes.map((g, i) => (
          <div key={i} className="RadioGroupWrapper">
            <RadioGroup.Item
              className="RadioGroupItem"
              value={g.opcao}
              id={`${g.id}`}
              key={i}
            >
              <RadioGroup.Indicator className="RadioGroupIndicator" />
            </RadioGroup.Item>
            <label className="Label" htmlFor={`${g.id}`}>
              {g.opcao}
            </label>
          </div>
        ))}
      </RadioGroup.Root>
    </form>
  );
};

export default RadioGroupDemo;