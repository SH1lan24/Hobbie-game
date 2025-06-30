import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { BsChevronDown } from 'react-icons/bs'
import usePlatforms from '../hooks/usePlatforms';
import { platform } from '../hooks/useGames';

interface props{
  onSelectedPlatform:(platform:platform)=> void;
  selectedPlatform:platform|null;
}

const platformSelector = ({onSelectedPlatform, selectedPlatform}:props) => {
    const {data}=usePlatforms();


  return (
<Menu>
    <MenuButton as={Button} rightIcon={<BsChevronDown />}>
   platform:{selectedPlatform?.name||'All'}
    </MenuButton>
    <MenuList>{data.map((platform)=><MenuItem onClick={()=> onSelectedPlatform(platform)} key={platform.id}>{platform.name}</MenuItem>)}</MenuList>
</Menu>
  )
}

export default platformSelector



