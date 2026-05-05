import { Dialog } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";
import "./style.css";
import { Input } from "./styled_components/input";
import { Fieldset } from "./styled_components/fieldset";
import { Label } from "./styled_components/label";
import { Button, IconButton } from "./styled_components/button";

const DialogDemo = () => (
  <Dialog.Root>
    <Dialog.Trigger asChild>
      <Button>Editar perfil</Button>
    </Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="DialogOverlay" />
      <Dialog.Content className="DialogContent">
        <Dialog.Title className="DialogTitle">Editar perfil</Dialog.Title>
        <Dialog.Description className="DialogDescription">
          Faça as mudanças no seu perfil e selecione salvar.
        </Dialog.Description>
        <Fieldset>
          <Label htmlFor="name">Nome</Label>
          <Input id="name" defaultValue="Agarikov" />
        </Fieldset>
        <Fieldset>
          <Label htmlFor="username">Sobrenome</Label>
          <Input id="username" defaultValue="@agarikov" />
        </Fieldset>
        <div className="ButtonWrapper">
          <Dialog.Close asChild>
            <Button>Salvar mudanças</Button>
          </Dialog.Close>
        </div>
        <Dialog.Close asChild>
          <IconButton aria-label="Close">
            <Cross2Icon />
          </IconButton>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
);

export default DialogDemo;