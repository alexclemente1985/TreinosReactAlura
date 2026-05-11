import { useEffect, useState } from "react"
import { Form, Heading, Wrapper } from "./styles"
import { Button } from "../../components/Button"
import { Dropdown } from "../../components/Dropdown"
import { FormLabel } from "../../components/FormLabel"
import { TextField } from "../../components/TextField"
import { Card } from "../Account/styles"
import { ListTransactionType } from "../../domain/usecases/ListTransactionType"
import { TransactionTypeSupabaseRepository } from "../../infra/supabase/TransactionTypeSupabaseRepository"
import { ITransactionType } from "../../domain/entities/ITransactionType"

import { CreateTransaction } from "../../domain/usecases/CreateTransaction"
import { TransactionSupabaseRepository } from "../../infra/supabase/TransactionSupabaseRepository"
import { useAuthContext } from "../../app/hooks/useAuthContext"
import { toast } from "react-toastify"

const listTransactionTypes = new ListTransactionType(new TransactionTypeSupabaseRepository())
const createTransaction = new CreateTransaction(new TransactionSupabaseRepository())

export const TransactionForm = () => {

    const [transactionTypes, setTransactionTypes] = useState<ITransactionType[]>([])
    const {session} = useAuthContext()

    useEffect(()=>{
        listTransactionTypes.execute()
        .then(data => setTransactionTypes(data));
    },[])

    const [transactionType, setTransactionType] = useState('')
    const [transactionValue, setTransactionValue] = useState('')

    const handleFormSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
        evt.preventDefault()
        console.log({
            transactionType,
            transactionValue
        })
        if (session){
            try {
              await createTransaction.execute(parseFloat(transactionValue), parseInt(transactionType), session.user.id )
              setTransactionType('')
              setTransactionValue('')
              toast.success('Transação cadastrada com sucesso!')
            }
            catch (e){
                toast.error(`Erro no cadastro da transação: ${e}`) 
            }
        }

    }

    return (
        <Card>
            <Wrapper>
                <Form onSubmit={handleFormSubmit}>
                    <Heading>
                        Nova transação
                    </Heading>
                    <fieldset>
                        <FormLabel>
                            Transação
                        </FormLabel>
                        <Dropdown
                            value={transactionType}
                            onChange={evt => setTransactionType(evt.target.value)}
                            required
                        >
                            <option value="" disabled hidden>
                                Selecione o tipo de transação
                            </option>
                            {transactionTypes.map(t => <option value={t.id}>{t.display}</option>)}
                            
                        </Dropdown>
                    </fieldset>
                    <fieldset>
                        <FormLabel>
                            Valor
                        </FormLabel>
                        <TextField
                            placeholder="R$ 00,00"
                            type="number"
                            value={transactionValue}
                            onChange={evt => setTransactionValue(evt.target.value)}
                            required
                        />
                    </fieldset>
                    <Button>
                        Concluir transação
                    </Button>
                </Form>
            </Wrapper>
        </Card>
    )
}