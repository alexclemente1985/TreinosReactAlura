import { Container, Flex, Skeleton, Switch, Text } from "@radix-ui/themes"

export const SkeletonTheme = () => {
    return (
        <div>
            {/* Skeleton com medidas */}
            <Skeleton width="48px" height="48px" />
            {/* Skeleton cobrindo componentes */}
            <Flex gap="4">
	            <Skeleton loading={true}>
	            	<Switch defaultChecked />
	            </Skeleton>

	            <Skeleton loading={false}>
	            	<Switch defaultChecked />
	            </Skeleton>
            </Flex>

            {/* Skeleton cobrindo textos */}
            <Container size="1">
            	<Flex direction="column" gap="3">
            		<Text>
            			<Skeleton>
            				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
            				felis tellus, efficitur id convallis a, viverra eget libero. Nam magna
            				erat, fringilla sed commodo sed, aliquet nec magna.
            			</Skeleton>
            		</Text>

            		<Skeleton>
            			<Text>
            				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque
            				felis tellus, efficitur id convallis a, viverra eget libero. Nam magna
            				erat, fringilla sed commodo sed, aliquet nec magna.
            			</Text>
            		</Skeleton>
            	</Flex>
            </Container>


        </div>

    )
}