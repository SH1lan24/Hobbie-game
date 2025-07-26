import useGames, { Platform } from "../hooks/useGames";
import { SimpleGrid, Text } from "@chakra-ui/react";
import GameCard from "./GameCard";
import GameCardSkeletons from "./GameCardSkeletons";
import GameCardContainer from "./GameCardContainer";
import { Genre } from "../hooks/useGenres";
import { GameQuery } from "../hooks/useGames";


 interface Props {
  gameQuery:GameQuery;
}
const GameGrid = ({gameQuery}: Props) => {
   const {data,error,isLoading}=useGames(gameQuery);
   const Skeletons=[1,2,3,4,5,6];
  return (
    <>
    {error&& <Text>{error}</Text>}
 <SimpleGrid columns={{sm:1,md:2,lg:3,xl:5}} padding={'10px'} spacing={3}>
  {isLoading&& 
  Skeletons.map((skeleton)=>(
    <GameCardContainer key={skeleton}> 
        <GameCardSkeletons  />
        </GameCardContainer>
 
  ))}
    {data.map((game) =>(
    <GameCardContainer key={game.id}>
      <GameCard  game={game} />
    </GameCardContainer>
  )
  )}
  </SimpleGrid>
  
  </>
  )
}

export default GameGrid