import { Button, ButtonGroup, Grid, GridItem } from '@chakra-ui/react'
import NavBar from './component/NavBar';
import GameGrid from './component/GameGrid';
function App() {
 return<Grid templateAreas={{
    base: `"nav" "main"`,
    lg:`"nav nav" "aside Main"`
 }}>
    <GridItem area='nav'>
      <NavBar/>
    </GridItem>
      <GridItem area='aside'>Aside  
      </GridItem>
        <GridItem area='main'>
          <GameGrid/>
        </GridItem>
 </Grid>
}

export default App;
