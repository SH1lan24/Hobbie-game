import { Button, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { BsChevronDown } from 'react-icons/bs'
import usePlatforms from '../hooks/usePlatforms';
import { platform } from '../hooks/useGames';

const platformSelector = () => {
    const {data}=usePlatforms();
  return (
<Menu>
    <MenuButton as={Button} rightIcon={<BsChevronDown/>}>platform
    </MenuButton>
    <MenuList>{data.map((platform)=><MenuItem key={platform.id}>{platform.name}</MenuItem>)}</MenuList>
</Menu>
  )
}

export default platformSelector



