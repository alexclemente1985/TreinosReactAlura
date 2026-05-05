import { Button, Flex, Text } from '@radix-ui/themes'
import './App.css'
import PopoverDemo from './components/popover/popover';
import SwitchDemo from './components/switch/switch';
import SwitchDemo2 from './components/switch/switch2';
import SliderDemo from './components/slider/slider';
import CheckboxDemo from './components/checkbox/checkbox';
import RadioGroupDemo, { type Opcao } from './components/radiogroup/radiogroup';
import SelectDemo from './components/select/select';
import ToastDemo from './components/toast/toast';
import AccordionDemo from './components/accordeon/accordeon';
import DialogDemo from './components/dialog/dialog';
import MenuBarDemo from './components/menubar/menubar';
import { DialogTheme } from './components/dialog/dialog2';
import MenubarTheme from './components/menubar/menubar_theme';
import { PopoverTheme } from './components/popover/popover_theme';
import { SelectTheme } from './components/select/select_theme';
import { TableTheme } from './components/table/table';
import { SkeletonTheme } from './components/skeleton/skeleton';

function App() {  
  const opcoes: Opcao[] = [
    {
      id: 1,
      opcao: "opção 1"
    },
    {
      id: 2,
      opcao: "opção 2"
    },
    {
      id: 3,
      opcao: "opção 3"
    },
  ]
  return (
    
		<Flex direction="column" gap="2">
      {/* <MenuBarDemo></MenuBarDemo> */}
      <MenubarTheme></MenubarTheme>
			<Text>Hello from Radix Themes :)</Text>
			<Button>Let's go</Button>
      <PopoverDemo></PopoverDemo>
      <PopoverTheme></PopoverTheme>
      <SwitchDemo texto='Teste Switch'></SwitchDemo>
      <SwitchDemo2 texto='Teste Switch 2'></SwitchDemo2>
      <Flex direction="row" justify="center" align="center">
        <SliderDemo></SliderDemo>
      </Flex>
      <Flex direction="row" justify="center" align="center" width="100%">
        <CheckboxDemo texto='Teste Checkbox'></CheckboxDemo>
      </Flex>
      <RadioGroupDemo opcoes={opcoes}></RadioGroupDemo>

      <SelectDemo></SelectDemo>
      <SelectTheme></SelectTheme>
      <ToastDemo></ToastDemo>
      <AccordionDemo></AccordionDemo>
      <DialogDemo></DialogDemo>
      <DialogTheme></DialogTheme>
      <TableTheme></TableTheme>
      <SkeletonTheme></SkeletonTheme>
		</Flex>
	);
}

export default App
