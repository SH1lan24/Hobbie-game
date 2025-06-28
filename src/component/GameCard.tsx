import { HStack, Text } from '@chakra-ui/react'
import { Game } from '../hooks/useGames'
import { Card, CardBody, Heading, Image } from '@chakra-ui/react'
import PlatformIconList from './PlatformIconList'
import CriticScore from './CriticScore'
import { get } from 'immer/dist/internal'
import getCroppedImageUrl from '../Services/image-url'

interface props{
    game:Game
}
const GameCard = ({game}:props) => {
  return (
 <Card >
    <Image src={getCroppedImageUrl( game.background_image)} />
    <CardBody>
        <Heading fontSize={"2xl"}>{game.name}
          
        <HStack justifyContent='space-between'>
 <PlatformIconList platforms={game.parent_platforms.map((p => p.platform))} />
  <CriticScore score={game.metacritic} />
        </HStack>
 </Heading>
    </CardBody>
 </Card>
    
  )
}

export default GameCard