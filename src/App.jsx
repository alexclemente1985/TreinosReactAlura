import { ChecklistsWrapper } from "./components/ChecklistsWrapper"
import { Container } from "./components/Container"
import { FabButton } from "./components/FabButton"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Heading } from "./components/Heading"
import { IconPlus, IconSchool } from "./components/icons"
import { SubHeading } from "./components/SubHeading"
import { ToDoItem } from "./components/ToDoItem"
import { ToDoList } from "./components/ToDoList"
import { Dialog } from "./components/Dialog"
import { use } from "react"
import { ToDoForm } from "./components/TodoForm"
import TodoContext from "./components/TodoProvider/TodoContext"
import { TodoGroup } from "./components/TodoGroup"
import { EmptyState } from "./components/EmptyState"


// const todos = [
//   // {
//   //   id: 1,
//   //   description: "JSX e componentes",
//   //   completed: false,
//   //   createdAt: "2022-10-31"
//   // },
//   // {
//   //   id: 2,
//   //   description: "Props, state e hooks",
//   //   completed: false,
//   //   createdAt: "2022-10-31"
//   // },
//   // {
//   //   id: 3,
//   //   description: "Ciclo de vida dos componentes",
//   //   completed: false,
//   //   createdAt: "2022-10-31"
//   // },
//   // {
//   //   id: 4,
//   //   description: "Testes unitários com Jest",
//   //   completed: false,
//   //   createdAt: "2022-10-31"
//   // }
// ]
// const completed = [
//   // {
//   //   id: 5,
//   //   description: "Controle de inputs e formulários controlados",
//   //   completed: true,
//   //   createdAt: "2022-10-31"
//   // },
//   // {
//   //   id: 6,
//   //   description: "Rotas dinâmicas",
//   //   completed: true,
//   //   createdAt: "2022-10-31"
//   // }
// ]

function App() {

  //const [showDialog, setShowDialog] = useState(false)
  const { todos, addTodo, showDialog, openFormTodoDialog, closeFormTodoDialog, selectedTodo, editTodo } = use(TodoContext)
  // const [todos, setTodos] = useState([
  //   {
  //   id: 1,
  //   description: "JSX e componentes",
  //   completed: false,
  //   createdAt: "2022-10-31"
  // },
  // {
  //   id: 2,
  //   description: "Props, state e hooks",
  //   completed: false,
  //   createdAt: "2022-10-31"
  // },
  // {
  //   id: 3,
  //   description: "Ciclo de vida dos componentes",
  //   completed: false,
  //   createdAt: "2022-10-31"
  // },
  // {
  //   id: 4,
  //   description: "Testes unitários com Jest",
  //   completed: false,
  //   createdAt: "2022-10-31"
  // }
  // ])

  // const toggleDialog = () => {
  //   setShowDialog(!showDialog)
  // }

  const handleFormSubmit = (formData) => {
    // addTodo(formData)
    // toggleDialog()
    if(selectedTodo){
      editTodo(formData)
    } else {
      addTodo(formData)
    }
    closeFormTodoDialog()
  }

  // const addTodo = (formData) => {
  //   const description = formData.get('description')
  //   setTodos(prevState => {
  //     const todo = {
  //       id: prevState.length+1,
  //       description,
  //       completed: false,
  //       createdAt: new Date().toISOString().split('T')[0]
  //     }
  //     return [...prevState, todo]
  //   })
    
  // }

  // const removeTodo = (todo) => {
  //   setTodos(prevState => {
  //     return prevState.filter(t => t.id !== todo.id)
  //   })
  // }

  // const toggleTodoCompleted = (todo) => {
  //   setTodos(prevState => {
  //     return prevState.map(t => {
  //       if (t.id == todo.id){
  //         return {
  //           ...t,
  //           completed: !t.completed
  //         }
  //       }
  //       return t
  //     })
  //   })
  // }

  return (
    <main>
      <Container>
        <Header>
          <Heading>
            <IconSchool /> Plano de estudos
          </Heading>
        </Header>
        
        <ChecklistsWrapper>
          <TodoGroup
          heading={"Para estudar"}
          items={todos.filter(t=>!t.completed)}
          />
          {todos.length == 0 && <EmptyState />}
          <TodoGroup
            heading="Concluído"
            items={todos.filter(t => t.completed)}
          />
          {/* <TodoGroup
            heading="Para estudar"
            items={todos.filter(t => !t.completed)}
            onToggleCompleted={toggleTodoCompleted}
            onDeleteTodo={deleteTodo}
          />

          <TodoGroup
            heading="Concluído"
            items={todos.filter(t => t.completed)}
            onToggleCompleted={toggleTodoCompleted}
            onDeleteTodo={deleteTodo}
          /> */}
          {/* <SubHeading>Para estudar</SubHeading>
          <ToDoList>
            {todos.filter(t => !t.completed).map(function (t) {
              return <ToDoItem key={t.id} item={t} onToggleCompleted={toggleTodoCompleted} onDeletedTodo = {removeTodo}/>
            })}
          </ToDoList>
          <SubHeading>Concluído</SubHeading>
          <ToDoList>
            {todos.filter(t => t.completed).map(function (t) {
              return <ToDoItem key={t.id} item={t} onToggleCompleted={toggleTodoCompleted} onDeletedTodo = {removeTodo}/>
            })}
          </ToDoList> */}
          
          <Footer>
            <Dialog isOpen={showDialog} onClose={closeFormTodoDialog}>
              <ToDoForm onSubmit={handleFormSubmit} defaultValue={selectedTodo?.description}/>
            </Dialog>
            <FabButton onClick={() => openFormTodoDialog()}>
              <IconPlus />
            </FabButton>
          </Footer>
        </ChecklistsWrapper>
      </Container>
    </main>
  )
}

export default App
